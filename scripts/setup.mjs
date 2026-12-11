#!/usr/bin/env node
/**
 * Setup wizard: `npm run setup`
 *
 * Turns this repository into someone's own photography portfolio. It asks for
 * name, contact links, About and Hire text, adds albums from folders of photos,
 * writes /content/*.json and /public/photos/, and can publish to GitHub Pages.
 *
 * Nothing is written until the last question; Ctrl+C at any point leaves the
 * repository as it was. No dependencies: Node 20+ only (macOS `sips` is used to
 * shrink photos when it is there).
 */
import { execFileSync, spawnSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"
import readline from "node:readline"

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..")
const contentDir = path.join(root, "content")
const publicDir = path.join(root, "public")
const read = (name) => JSON.parse(fs.readFileSync(path.join(contentDir, name), "utf8"))

const tty = process.stdout.isTTY
const paint = (code) => (s) => (tty ? `\x1b[${code}m${s}\x1b[0m` : s)
const bold = paint(1)
const dim = paint(2)
const green = paint(32)
const yellow = paint(33)

/* ---------- input: a line queue, so answers can also be piped in ---------- */

const rl = readline.createInterface({ input: process.stdin, terminal: tty })
const lines = []
const waiting = []
let closed = false
rl.on("line", (l) => (waiting.length ? waiting.shift()(l) : lines.push(l)))
rl.on("close", () => {
  closed = true
  while (waiting.length) waiting.shift()(null)
})
rl.on("SIGINT", () => {
  console.log(`\n${yellow("Stopped. Nothing was changed.")}`)
  process.exit(130)
})
const nextLine = () =>
  lines.length ? Promise.resolve(lines.shift()) : closed ? Promise.resolve(null) : new Promise((r) => waiting.push(r))

/** Ask one question. Enter keeps `def`. `required` repeats until there is an answer. */
async function ask(label, { def = "", required = false, check } = {}) {
  for (;;) {
    process.stdout.write(`  ${label}${def !== "" ? dim(` [${def}]`) : ""}: `)
    const line = await nextLine()
    if (line === null) {
      console.log(`\n${yellow("Input ended before the wizard finished. Nothing was changed.")}`)
      process.exit(1)
    }
    if (!tty) process.stdout.write(`${line}\n`)
    const answer = line.trim() === "" ? String(def) : line.trim()
    if (answer === "" && required) {
      console.log(yellow("    This one is needed."))
      continue
    }
    const problem = answer !== "" && check ? check(answer) : null
    if (problem) {
      console.log(yellow(`    ${problem}`))
      continue
    }
    return answer
  }
}

const yes = async (label, def = true) => /^y/i.test(await ask(`${label} ${dim(def ? "(Y/n)" : "(y/N)")}`, { def: def ? "y" : "n" }))

/** Ask for items one per line until an empty answer. */
async function askList(label, hint) {
  console.log(`  ${label} ${dim(`(${hint}; empty line to finish)`)}`)
  const out = []
  for (;;) {
    const a = await ask(`  ${out.length + 1}`)
    if (!a) return out
    out.push(a)
  }
}

const section = (n, title) => console.log(`\n${bold(`${n}/6  ${title}`)}`)
const thisYear = new Date().getFullYear()
const isYear = (a) => (/^\d{4}$/.test(a) && +a >= 1900 && +a <= thisYear + 1 ? null : `A year like ${thisYear}, please.`)
const splitList = (a) =>
  a
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
const slugify = (s) =>
  s
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "album"
const expandHome = (p) => (p.startsWith("~") ? path.join(process.env.HOME ?? "", p.slice(1)) : p)

/* ---------- images: size from the file header, no libraries ---------- */

const IMAGE = /\.(jpe?g|png|webp)$/i

function imageSize(file) {
  const b = fs.readFileSync(file)
  if (b.readUInt32BE(0) === 0x89504e47) return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) }
  if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
    const kind = b.toString("ascii", 12, 16)
    if (kind === "VP8X") return { w: 1 + b.readUIntLE(24, 3), h: 1 + b.readUIntLE(27, 3) }
    if (kind === "VP8L") {
      const v = b.readUInt32LE(21)
      return { w: 1 + (v & 0x3fff), h: 1 + ((v >> 14) & 0x3fff) }
    }
    return { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff }
  }
  if (b[0] !== 0xff || b[1] !== 0xd8) throw new Error("not a JPEG, PNG or WebP file")
  let orientation = 1
  for (let i = 2; i < b.length; ) {
    if (b[i] !== 0xff) {
      i++
      continue
    }
    const marker = b[i + 1]
    const len = b.readUInt16BE(i + 2)
    if (marker === 0xe1 && b.toString("ascii", i + 4, i + 8) === "Exif") orientation = exifOrientation(b, i + 10) ?? 1
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      const h = b.readUInt16BE(i + 5)
      const w = b.readUInt16BE(i + 7)
      // orientations 5-8 are turned a quarter, so the picture shows the other way round
      return orientation >= 5 ? { w: h, h: w } : { w, h }
    }
    i += 2 + len
  }
  throw new Error("could not read the image size")
}

function exifOrientation(b, tiff) {
  const le = b.toString("ascii", tiff, tiff + 2) === "II"
  const u16 = (o) => (le ? b.readUInt16LE(o) : b.readUInt16BE(o))
  const u32 = (o) => (le ? b.readUInt32LE(o) : b.readUInt32BE(o))
  const ifd = tiff + u32(tiff + 4)
  for (let k = 0, n = u16(ifd); k < n; k++) {
    const e = ifd + 2 + k * 12
    if (u16(e) === 0x0112) return u16(e + 8)
  }
  return null
}

const hasSips = process.platform === "darwin" && spawnSync("sips", ["--help"], { stdio: "ignore" }).status === 0

/** Copy a photo into /public, shrunk to 2400px on the long side when sips is available. Returns the web path. */
function placePhoto(src, dir, name) {
  fs.mkdirSync(path.join(publicDir, dir), { recursive: true })
  if (hasSips) {
    const out = path.join(publicDir, dir, `${name}.jpg`)
    if (path.resolve(src) === out) return `/${dir}/${name}.jpg`
    execFileSync("sips", ["-Z", "2400", "-s", "format", "jpeg", "-s", "formatOptions", "84", src, "--out", out], {
      stdio: "ignore",
    })
    return `/${dir}/${name}.jpg`
  }
  const ext = path.extname(src).toLowerCase().replace(".jpeg", ".jpg")
  const out = path.join(publicDir, dir, `${name}${ext}`)
  if (path.resolve(src) !== out) fs.copyFileSync(src, out)
  return `/${dir}/${name}${ext}`
}

/* ---------- the questions ---------- */

const current = { site: read("site.json"), about: read("about.json"), hire: read("hire.json"), albums: read("albums.json") }

console.log(`
${bold("Portfolio setup")}
This fills in your name, links, About and Hire pages and your albums, then can
publish the site to GitHub Pages. Press Enter to keep the value in [brackets].
Nothing is written until you confirm at the end.`)

console.log(
  `\nThe site is currently set up for ${bold(current.site.name)}, with ${current.albums.length} album(s).`
)
const fresh = await yes("Start fresh: replace their name, links, About text and albums with yours?", true)
const was = (v) => (fresh ? "" : v)

section(1, "You")
const name = await ask("Your name", { def: was(current.site.name), required: true })
const role = await ask("What you do", { def: fresh ? "Photographer" : current.site.role, required: true })
const city = await ask("City", { def: was(current.site.city), required: true })
const country = await ask("Country", { def: was(current.site.country), required: true })
const since = +(await ask("Photographing since (year)", { def: was(current.site.since), required: true, check: isYear }))
const tagline = await ask("One line about your work (search engines show it)", {
  def: fresh ? `${role} based in ${city}, ${country}.` : current.site.tagline,
  required: true,
})

section(2, "Contact")
const email = await ask("Email for enquiries", {
  def: was(current.site.email),
  required: true,
  check: (a) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a) ? null : "That does not look like an email address."),
})
const oldLink = (label) => current.site.social.find((s) => s.label === label)
const handle = (a) => a.replace(/^@/, "").replace(/^https?:\/\/[^/]+\//, "").replace(/\/$/, "")
const instagram = handle(
  await ask(`Instagram username ${dim("(empty to skip)")}`, { def: fresh ? "" : (oldLink("Instagram")?.handle ?? "") })
)
const github = handle(
  await ask(`GitHub username ${dim("(empty to skip)")}`, { def: fresh ? "" : (oldLink("GitHub")?.handle ?? "") })
)
const social = []
if (instagram) social.push({ label: "Instagram", handle: `@${instagram}`, href: `https://instagram.com/${instagram}`, contact: true })
if (github) social.push({ label: "GitHub", handle: github, href: `https://github.com/${github}`, contact: false })
const others = current.site.social.filter((s) => !["Instagram", "GitHub"].includes(s.label))
if (!fresh && others.length && (await yes(`Keep your other links (${others.map((s) => s.label).join(", ")})?`))) {
  social.push(...others)
}
const MESSAGING = /instagram|whatsapp|telegram|line|facebook|messenger|threads|^x$|twitter/i
for (const entry of await askList("Other links", "Label URL, e.g. Behance https://behance.net/you")) {
  const m = entry.match(/^(.+?)\s+(https?:\/\/\S+)$/)
  if (!m) {
    console.log(yellow(`    Skipped "${entry}": write the label, a space, then the full URL.`))
    continue
  }
  const href = m[2]
  social.push({ label: m[1], handle: href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""), href, contact: MESSAGING.test(m[1]) })
}

section(3, "About page")
let portraitFile = null
let portrait = fresh ? undefined : current.about.portrait
const portraitAnswer = await ask(
  `A photo of you ${dim(portrait ? "(path to an image, Enter keeps the current one, - for none)" : "(path to an image, empty for none)")}`,
  {
    check: (a) => {
      if (a === "-") return null
      const p = path.resolve(expandHome(a))
      return fs.existsSync(p) && IMAGE.test(p) ? null : "Give the path to a JPEG, PNG or WebP file."
    },
  }
)
if (portraitAnswer === "-") portrait = undefined
else if (portraitAnswer) portraitFile = path.resolve(expandHome(portraitAnswer))
let portraitCaption = portrait?.caption ?? ""
if (portraitFile || portrait) portraitCaption = await ask("Caption under it", { def: portraitCaption || `Portrait, ${city}` })

console.log(dim("  Your story, in a few short paragraphs. The first one is shown largest."))
const lead = await ask("First paragraph", {
  def: fresh ? `Hello, I'm ${name}, a ${role.toLowerCase()} based in ${city}, ${country}.` : current.about.bio[0],
  required: true,
})
let bio = [lead]
if (!fresh && current.about.bio.length > 1 && (await yes(`Keep the other ${current.about.bio.length - 1} paragraph(s)?`))) {
  bio.push(...current.about.bio.slice(1))
}
bio.push(...(await askList("More paragraphs", "one paragraph per line")))

let experience = fresh ? [] : current.about.experience
if (experience.length && !(await yes(`Keep your ${experience.length} experience entries?`))) experience = []
for (const entry of await askList("Experience", "period | title | place, e.g. 2023 — now | Freelance photographer | Bandung")) {
  const [period, title, place = ""] = entry.split("|").map((s) => s.trim())
  if (period && title) experience.push({ period, title, place })
  else console.log(yellow(`    Skipped "${entry}": use period | title | place.`))
}
const lists = []
const oldList = (label) => (fresh ? "" : (current.about.lists.find((l) => l.label === label)?.items.join(", ") ?? ""))
const kit = splitList(await ask(`Kit ${dim("(cameras and lenses, comma-separated)")}`, { def: oldList("Kit") }))
if (kit.length) lists.push({ label: "Kit", items: kit })
const edit = splitList(await ask(`Edit ${dim("(software, comma-separated)")}`, { def: oldList("Edit") }))
if (edit.length) lists.push({ label: "Edit", items: edit })

section(4, "Hire page")
const status = await ask(`Booking status badge ${dim("(e.g. Booking from March; - for none)")}`, {
  def: fresh ? "Open for bookings" : (current.hire.status ?? "-"),
})
const reach = await ask("Where you take work", {
  def: fresh ? `Available for commissions across ${country} and, with enough notice, anywhere else.` : current.hire.reach,
  required: true,
})
console.log(dim(`  Services listed now: ${current.hire.services.map((s) => s.title).join(", ")}.`))
let services = current.hire.services
if (!(await yes("Keep these services?"))) {
  services = []
  for (const entry of await askList("Services", "title | one or two sentences")) {
    const [title, body = ""] = entry.split("|").map((s) => s.trim())
    if (title) services.push({ title, body })
  }
}
const steps = current.hire.steps
console.log(dim('  The "How it works" steps stay as they are; edit content/hire.json to change them.'))

section(5, "Albums")
const albums = fresh ? [] : [...current.albums]
console.log(
  dim(
    `  Point to a folder of photos for each album (JPEG, PNG or WebP). Photos are copied${hasSips ? " and resized to 2400px" : ""}\n  into public/photos/; the originals are not touched. Files are used in name order.`
  )
)
if (!hasSips) console.log(yellow("  Resize photos to about 2400px on the long side first: large files make the site slow."))
const taken = new Set(albums.map((a) => a.slug))
const pending = [] // { album, files } copied when the user confirms
for (;;) {
  const folderAnswer = await ask(
    albums.length + pending.length ? `Folder for another album ${dim("(empty to finish)")}` : "Folder for your first album",
    {
      required: albums.length + pending.length === 0,
      check: (a) => {
        const p = path.resolve(expandHome(a))
        if (!fs.existsSync(p) || !fs.statSync(p).isDirectory()) return "That folder does not exist."
        return fs.readdirSync(p).some((f) => IMAGE.test(f)) ? null : "No JPEG, PNG or WebP files in that folder."
      },
    }
  )
  if (!folderAnswer) break
  const folder = path.resolve(expandHome(folderAnswer))
  const files = fs
    .readdirSync(folder)
    .filter((f) => IMAGE.test(f) && !f.startsWith("."))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((f) => path.join(folder, f))
  console.log(dim(`    ${files.length} photo(s) found.`))
  const title = await ask("Album title", { def: path.basename(folder), required: true })
  let slug = slugify(title)
  for (let k = 2; taken.has(slug); k++) slug = `${slugify(title)}-${k}`
  taken.add(slug)
  const year = +(await ask("Year", { def: thisYear, required: true, check: isYear }))
  const location = await ask(`Place ${dim("(empty to leave out)")}`)
  const summary = await ask("A sentence or two about it", { required: true })
  const cover = +(await ask(`Cover photo number ${dim(`(1-${files.length})`)}`, {
    def: 1,
    check: (a) => (/^\d+$/.test(a) && +a >= 1 && +a <= files.length ? null : `A number from 1 to ${files.length}.`),
  }))
  const album = { slug, title, year, ...(location && { location }), summary, featured: true, cover: cover - 1, photos: [] }
  pending.push({ album, files })
}

/* ---------- confirm and write ---------- */

section(6, "Save")
const removed = fresh ? current.albums : []
console.log(`  ${bold(name)}, ${role}, ${city}, ${country} (since ${since})`)
console.log(`  ${email}${social.length ? ` · ${social.map((s) => s.label).join(" · ")}` : ""}`)
console.log(`  Albums: ${[...albums.map((a) => a.title), ...pending.map((p) => `${p.album.title} (new, ${p.files.length} photos)`)].join(", ")}`)
if (removed.length) console.log(yellow(`  Removes ${removed.length} album(s) of ${current.site.name} and their photos from public/photos/.`))
if (!(await yes("Write these changes?"))) {
  console.log("Nothing was changed.")
  process.exit(0)
}

if (portraitFile) {
  const src = placePhoto(portraitFile, "photos/about", "portrait")
  const { w, h } = imageSize(path.join(publicDir, src))
  portrait = { src, w, h, alt: `Portrait of ${name}` }
}
if (portrait) portrait = { ...portrait, caption: portraitCaption || undefined }

for (const { album, files } of pending) {
  process.stdout.write(`  Copying ${album.title} `)
  files.forEach((file, i) => {
    const src = placePhoto(file, `photos/${album.slug}`, `${album.slug}-${String(i + 1).padStart(2, "0")}`)
    const { w, h } = imageSize(path.join(publicDir, src))
    album.photos.push({ src, w, h, alt: `${album.title}, frame ${i + 1}` })
    process.stdout.write(".")
  })
  if (album.photos.every((p) => p.h > p.w)) album.layout = "portrait"
  process.stdout.write(" done\n")
  albums.unshift(album)
}
albums.sort((a, b) => b.year - a.year)

const write = (file, data) => fs.writeFileSync(path.join(contentDir, file), `${JSON.stringify(data, null, 2)}\n`)
write("site.json", { name, role, city, country, since, tagline, email, social })
write("about.json", { ...(portrait && { portrait }), bio, experience, lists })
write("hire.json", { ...(status !== "-" && { status }), reach, services, steps })
write("albums.json", albums)
// last, photos of what was replaced, unless the new content still uses them
const kept = new Set([portrait?.src, ...albums.flatMap((a) => a.photos.map((p) => p.src))].filter(Boolean))
const dropFiles = [...removed.flatMap((a) => a.photos.map((p) => p.src)), current.about.portrait?.src].filter(
  (src) => src && !kept.has(src)
)
for (const src of dropFiles) {
  const file = path.join(publicDir, src)
  if (file.startsWith(path.join(publicDir, "photos") + path.sep) && fs.existsSync(file)) fs.rmSync(file)
}
for (const dir of new Set(dropFiles.map((src) => path.dirname(path.join(publicDir, src))))) {
  if (fs.existsSync(dir) && fs.readdirSync(dir).length === 0) fs.rmdirSync(dir)
}

console.log(green("\n  Saved content/site.json, about.json, hire.json and albums.json."))
console.log(dim("  Photo captions are plain for now: edit alt and add a quote per photo in content/albums.json."))

/* ---------- GitHub Pages ---------- */

const run = (cmd, args) => spawnSync(cmd, args, { cwd: root, encoding: "utf8" })
const origin = run("git", ["remote", "get-url", "origin"]).stdout?.trim() ?? ""
const repoMatch = origin.match(/github\.com[:/]([^/]+)\/(.+?)(\.git)?$/)
const hasGh = run("gh", ["auth", "status"]).status === 0
// a clone of someone else's repository points at theirs: only offer to push where you may
const canPush =
  repoMatch && hasGh && run("gh", ["api", `repos/${repoMatch[1]}/${repoMatch[2]}`, "--jq", ".permissions.push"]).stdout?.trim() === "true"

console.log(`\n${bold("Publish on GitHub Pages")}`)
const pagesUrl = (owner, repo) =>
  repo.toLowerCase() === `${owner.toLowerCase()}.github.io` ? `https://${owner}.github.io/` : `https://${owner}.github.io/${repo}/`

if (canPush && (await yes(`Commit, push to ${repoMatch[1]}/${repoMatch[2]} and turn on GitHub Pages now?`, false))) {
  run("git", ["add", "content", "public"])
  run("git", ["commit", "-m", "chore: set up portfolio content"])
  const push = run("git", ["push"])
  if (push.status !== 0) console.log(yellow(`  git push failed:\n${push.stderr}`))
  const pages = run("gh", ["api", "-X", "POST", `repos/${repoMatch[1]}/${repoMatch[2]}/pages`, "-f", "build_type=workflow"])
  if (pages.status !== 0 && !/already/i.test(pages.stderr)) {
    run("gh", ["api", "-X", "PUT", `repos/${repoMatch[1]}/${repoMatch[2]}/pages`, "-f", "build_type=workflow"])
  }
  console.log(green(`  Pushed. The site builds in a minute or two at ${pagesUrl(repoMatch[1], repoMatch[2])}`))
} else if (!repoMatch && hasGh && (await yes("Create a new public GitHub repository for this site and publish it?", false))) {
  const repo = await ask("Repository name", { def: "portfolio", required: true })
  run("git", ["add", "-A"])
  run("git", ["commit", "-m", "chore: set up portfolio content"])
  const made = run("gh", ["repo", "create", repo, "--public", "--source", ".", "--remote", "origin", "--push"])
  if (made.status !== 0) console.log(yellow(`  Could not create the repository:\n${made.stderr}`))
  else {
    const owner = run("gh", ["api", "user", "--jq", ".login"]).stdout.trim()
    run("gh", ["api", "-X", "POST", `repos/${owner}/${repo}/pages`, "-f", "build_type=workflow"])
    console.log(green(`  Published. The site builds in a minute or two at ${pagesUrl(owner, repo)}`))
  }
} else {
  if (repoMatch && !canPush) console.log(dim(`  This folder still points at ${repoMatch[1]}/${repoMatch[2]}, which you cannot push to. Fork it or make your own repository first.`))
  console.log(`  1. Push this folder to a GitHub repository (any name works; name it ${dim("<you>.github.io")} for a site at the root).
  2. On GitHub: Settings → Pages → Build and deployment → Source: ${bold("GitHub Actions")}.
  3. Every push to main builds and publishes the site (.github/workflows/deploy.yml).`)
}

console.log(`\nPreview it now with ${bold("npm run dev")}.\n`)
rl.close()
