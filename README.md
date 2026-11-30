# Ahmad Abu Abed — Architecture Portfolio

A static website for GitHub Pages. No server, no build step, no paid hosting.

## Publish it (first time, in the browser)

1. Sign in to GitHub and create a new **public** repository named exactly `YOUR-USERNAME.github.io`.
2. Open the repository, choose **Add file → Upload files**, and drag in **everything inside this folder**
   (`index.html`, `css`, `js`, `data`, `assets`, `projects`, …). Click **Commit changes**.
3. Go to **Settings → Pages**. Under *Build and deployment* choose **Deploy from a branch**,
   branch **main**, folder **/ (root)**, then **Save**.
4. Wait one to two minutes, then open `https://YOUR-USERNAME.github.io/`.

Tip: GitHub's web uploader accepts up to 100 files at a time. If it complains, upload the folders one by one
(`assets` last), keeping the same folder structure.

## Change text, contact details or the CV content

Edit **`data/portfolio.js`** (on GitHub: open the file → pencil icon → edit → *Commit changes*).
Everything on the site comes from this one file: your bio, email, phone, software, languages, projects,
captions and drawing scales. Keep the quotes `'…'` and commas as they are.

- Hide the phone number: set `showPhone: false`.
- Add LinkedIn: in `links`, add `{ label: 'LinkedIn', url: 'https://www.linkedin.com/in/…' }`.
- Add a job: add a line to `experience`, e.g. `{ years: '2026–', title: 'Architect, Office name', place: 'City · what you do' }`.

The downloadable CV files are in `assets/documents/`. After changing your details, replace
`Ahmad_Abu_Abed_CV.pdf` (open the CV page and use *Print → Save as PDF*, A4, no margins, background graphics on)
and edit `Ahmad_Abu_Abed_CV.docx` in Word.

## Add a project

1. Put its images in `assets/images/projects/NEW-ID/` (lowercase names, no spaces;
   renders as JPG/WebP about 2400 px wide, drawings as PNG/JPG).
2. In `data/portfolio.js`, copy a whole project block `{ … }`, change its `id` to `NEW-ID`, and edit its text and image paths.
3. Copy `projects/_template.html` to `projects/NEW-ID.html` and replace `NEW-PROJECT-ID` and the title/description lines inside it.

To remove a project, delete its block in `data/portfolio.js` and its file in `projects/`.
To reorder projects, move the blocks; the home page follows that order.

## Good to know

- **A public repository is public in full.** Every file you upload can be downloaded, even if no page links to it.
  Do not upload private documents, the original Canva PDF or anything you do not want shared.
- Light/dark mode follows the visitor's system setting; the switch in the header remembers their choice.
- `data/images.js` lists image sizes and lighter display copies (`*-1280.webp`). New images do not need to be listed there.
- After you know your address, replace `[github-username]` in `sitemap.xml` and `robots.txt`.
- Fonts: Montserrat (SIL Open Font License, included in `assets/fonts`).
