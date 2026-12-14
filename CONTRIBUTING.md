# Add a project

A new build is one Markdown file and a folder of images. Push them to `main`. GitHub Pages rebuilds the site. You do not run an Actions workflow, and you do not edit the HTML templates.

Do this from the GitHub website, or from your own computer. The website path is enough.

## Before you upload anything

This site is public.

- Use your first name, Jack, and the handle jackuar78.
- Do not add a last name, school, city, email address, phone number, or a photo of your face.
- Do not add passwords, tokens, or game account names.
- Photos are of the build: parts, prints, wiring, the bench. Not a portrait.

## 1. Copy the template

1. Open `templates/new-project.md`.
2. Click **Raw** (or select all of the file) and copy everything, including both `---` lines at the top.
3. In the repo, choose **Add file → Create new file**.
4. Name the file `_projects/your-project-name.md`.

Rules for the name:

- Lowercase letters, numbers, and hyphens only.
- No spaces.
- Do not start the filename with `_`. The folder is `_projects`. The file is not.
- The name becomes the address. `_projects/desk-lamp.md` is published at `/projects/desk-lamp/`.

Paste the template into the new file.

## 2. Add a cover image

1. Choose **Add file → Upload files**.
2. Upload into this folder (create it by typing the path):

   `assets/images/projects/your-project-name/`

3. Name the cover `cover.jpg`, `cover.png`, or `cover.webp`. A picture about 1600 pixels wide is enough. Keep each photo under about 1 MB so the page stays fast.

You can add more photos in that same folder and place them in the write-up:

```markdown
![Servo horn screwed to the printed arm](/assets/images/projects/your-project-name/servo-horn.jpg)
```

The words in the brackets are the alt text. Say what the photo shows.

The starter projects use `.svg` diagrams labeled PLACEHOLDER. Replace the file and point `cover:` at your photo. Delete the placeholder caption when the photo is real.

## 3. Fill in the top of the file

The block between the two `---` lines is front matter. This is the part the home page reads.

```yaml
---
layout: project
title: "Desk lamp"
date: 2026-06-01
summary: "A printed arm and an Arduino that aim a lamp."
tags:
  - 3D printing
  - Arduino
cover: /assets/images/projects/desk-lamp/cover.jpg
cover_alt: "Printed lamp arm clamped to the edge of a bench."
placeholder: true
---
```

| Field | What to put |
| --- | --- |
| `title` | The project name. If it contains a colon, keep the quotes. |
| `date` | The day you want it sorted by, as `YYYY-MM-DD`. Newest date shows first. |
| `date_is_placeholder` | Leave this line in while the date is a guess. The page says "Date TBD" instead of printing that guess. Delete the line when the date is real. |
| `summary` | One sentence. It shows on the card. |
| `tags` | See the list below. A project can have more than one. |
| `cover` | Site path to the image, starting with `/assets/images/...` |
| `cover_alt` | What a screen reader should say about the photo. |
| `cover_caption` | Optional line under the photo. Delete it if you do not want one. |
| `placeholder` | `true` while the page still has TODOs. The card says "In progress". Set `false` when the write-up is done. |
| `video` | Optional. A YouTube link or an mp4 path. Leave the line out if you have no video. |
| `stl` | Optional. Link to an STL or a repo, or a path in this site. |
| `code` | Optional. Link to the program. |
| `published` | Optional. Set `false` to hide the project. Delete the line when you want it on the site. |

Tags the filters already know, spelled like this:

- `3D printing`
- `Arduino`
- `Raspberry Pi`
- `Robotics`
- `CAD`

Capitalization does not have to match. A tag that is not in that list still gets a button. Do not put a `|` character in a tag.

Video examples (delete the `#` and the space to turn a line on):

```yaml
video: "https://www.youtube.com/watch?v=VIDEO_ID"
video: "https://youtu.be/VIDEO_ID"
video: /assets/images/projects/your-project-name/demo.mp4
```

YouTube embeds use the no-cookie player. That still loads YouTube when someone hits play. An mp4 in the repo does not. Prefer YouTube for anything long. GitHub rejects files over 100 MB, and a huge video makes the site slow to clone. A short clip is fine.

`stl:` and `code:` can be an `https://` link or a path that starts with `/`.

## 4. Write the sections

The template headings are the page outline:

1. **Problem / idea** — what you wanted to make.
2. **How it works** — the mechanism, in your own words.
3. **Parts** — a table. Only rows you actually used. Qty can be a number.
4. **Wiring and electronics** — the real circuit, or delete the section.
5. **Key code** — a fenced block so it is highlighted, or delete the section.
6. **CAD and STL files** — whether you modeled it, and where the file is.
7. **What went wrong, and what I learned**
8. **What's next**

A fenced block starts and ends with three backticks. Put the language on the first line:

````markdown
```cpp
void setup() {
}
```
````

Use `cpp` for Arduino sketches and `python` for Python. Do not leave the sample `setup` / `loop` from the template in a finished page. That sample is not from a build.

Lines that start with `>` are notes. The TODO notes are for you. Replace them or delete them.

Delete a whole section if the build does not have that part. A printed mask with no circuit does not need a wiring section.

## 5. Publish it

Commit the Markdown file and the images to the `main` branch. Wait a minute, then refresh the site.

The home page lists projects with the newest `date` first. While `date_is_placeholder` is set, visitors see "Date TBD", but the date is still used for order.

When the page is actually done:

- Replace every TODO.
- Set `placeholder: false`.
- Set `date` to the real day and delete `date_is_placeholder`.

## Checklist

- [ ] File is `_projects/your-project-name.md`
- [ ] Title, date, summary, tags, cover, and cover alt text are filled in
- [ ] Cover image is a photo of the build, not a face
- [ ] TODOs are replaced, or the section is deleted
- [ ] No last name, school, city, email, phone, password, or account name
- [ ] `placeholder: false` when the page is finished
- [ ] Pushed to `main`

## Preview before you push

If you have Ruby installed, the [README](README.md) has the `bundle exec jekyll serve` command. On http://127.0.0.1:4000 you can click the tag buttons and open the new page. Skipping the local preview is fine. The live site rebuilds from `main`.
