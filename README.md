# jackuar78

Personal maker portfolio for Jack. It is a static site built with [Jekyll](https://jekyllrb.com/) so GitHub Pages can publish it from the `main` branch.

After this repository is transferred to the **jackuar78** account and renamed, the live site is:

**https://jackuar78.github.io**

The site is the whole domain (a user site), not a project site in a subfolder. Links, images, and CSS all start at `/`. Do not set `baseurl` in `_config.yml`.

There is no GitHub Actions workflow and no analytics. Pages runs Jekyll itself.

## Add a project

One Markdown file plus an images folder. Copy `templates/new-project.md` to `_projects/your-project-name.md`, put photos in `assets/images/projects/your-project-name/`, and push to `main`.

The click-by-click version is [CONTRIBUTING.md](CONTRIBUTING.md). You can do it from the GitHub website. You do not need Ruby for that.

The four projects already in `_projects/` are drafts. The summaries match the builds. Anything marked TODO is waiting to be written. Placeholder images are diagrams, not photos. Replace them, and correct any sentence that is off.

## Preview on your computer

You need [Ruby](https://jekyllrb.com/docs/installation/) (the version GitHub Pages uses is in the same family as Ruby 3). Then, in this folder:

```bash
gem install bundler
bundle install
bundle exec jekyll serve
```

Open http://127.0.0.1:4000

If `gem install` says you do not have permission, run `gem install bundler --user-install` and add the path it prints to your `PATH`.

If Bundler says the lockfile does not include your platform, run `bundle lock --add-platform ruby` and then `bundle install` again.

`Gemfile` is only for this local preview. GitHub Pages ignores it and uses its own Jekyll.

Editing on github.com and pushing to `main` is enough to update the live site. A local preview is optional.

## Privacy

This is a public site. Do not add a last name, school, city, email address, phone number, or a photo of a face. Use the first name Jack and the handle jackuar78. Do not add analytics, trackers, or a contact form.

## Go live on GitHub Pages

Merge the site onto `main` first. GitHub publishes the default branch. The default branch should stay `main`.

A repository can be named `jackuar78.github.io` only while the **jackuar78** account owns it. Transfer first, then rename. If that account already has a repository with this name, rename or delete the empty one before this rename.

### 1. Make the repository public

GitHub Pages for a free user site needs a public repository.

1. Open **Settings → General**.
2. Under **Danger Zone**, choose **Change repository visibility**.
3. Set it to **Public**.

Skip this if it is already public.

### 2. Transfer it to jackuar78

1. Stay in **Settings → General**.
2. Under **Danger Zone**, choose **Transfer ownership**.
3. Transfer the repository to the GitHub account **jackuar78**.
4. Finish whatever confirmation GitHub asks for. The jackuar78 account has to accept the transfer.
5. Sign in as **jackuar78** once the transfer is done.

### 3. Rename it

1. Open the transferred repository.
2. **Settings → General → Repository name**.
3. Set the name to exactly `jackuar78.github.io`.
4. Save with **Rename**.

### 4. Check the branch

**Settings → General → Default branch** should be `main`. Do not change it if it already is.

### 5. Check Pages

**Settings → Pages**:

- **Source** should be **Deploy from a branch**, not GitHub Actions.
- **Branch** should be `main`, folder **/ (root)**.

A user site often turns that on by itself when the repository is named `username.github.io`. If those values are already set, do not change them.

If Pages is off, set **Deploy from a branch**, branch `main`, folder **/ (root)**, and save.

Do not add a workflow file to publish the site. Do not add a file named `.nojekyll`. Do not add a `CNAME` file unless you have a domain of your own and you mean to use it.

### 6. Open the site

Wait for the Pages build to finish. The first build can take a few minutes. Then check:

- https://jackuar78.github.io loads, with styling, the handle, and four project cards.
- The tag row filters the cards. **Arduino** leaves the loot harvester. **Raspberry Pi** shows none yet. **All** brings the four cards back.
- A project page opens, including the parts table and the code block.
- https://jackuar78.github.io/about/ opens.
- A bad URL such as https://jackuar78.github.io/not-a-page shows the "Page not found" page.
- The footer link goes to https://github.com/jackuar78.
- The browser does not load an analytics script. There should be no request to a tracker.

HTTPS is included. You do not install a certificate.

## If something looks wrong

- **The address bar contains a repository name** after the domain, such as `github.io/some-repo/`. This site is built for the root of `jackuar78.github.io` only. Styles will not load on a project-site URL. Finish the rename, or preview with `bundle exec jekyll serve`.
- **The page shows `{{` or `{%`.** Jekyll did not run. Delete `.nojekyll` if it exists. In **Settings → Pages**, use **Deploy from a branch**, not GitHub Actions.
- **A project is missing.** The file must be in `_projects/`, must not start with `_`, and must not contain `published: false`. The front matter needs a `title`, and the `---` lines must be the first and last lines of that block.
- **The Pages build failed.** Open the commit and read the Pages log. A broken front matter block is the usual cause: a title that contains a colon needs quotes, and the opening and closing `---` must line up.
- **The site is a 404 right after the rename.** Wait and refresh. Then recheck the repository name, the default branch, and the Pages source.

## Layout of the repo

| Path | What it is |
| --- | --- |
| `_config.yml` | Site title, URL, project tags. `baseurl` stays empty. |
| `_layouts/`, `_includes/` | Page templates. |
| `_projects/*.md` | One file per project. |
| `templates/new-project.md` | File to copy for the next project. |
| `assets/` | CSS, the tag filter, and images. |
| `about.md` | About page. |
| `index.html` | Home page. |
| `404.html` | Unknown URLs. |
| `CONTRIBUTING.md` | How to add a project. |

Project pages are generated from the Markdown. You do not copy HTML to add a build.
