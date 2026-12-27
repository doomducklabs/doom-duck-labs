# Doom Duck Labs

Design 01B · GitHub Pages edition

This catalogue uses relative paths and runs directly in a modern browser. No installation, build, database, external fonts or API credentials are required. The site has no tracking scripts, file uploads or embedded model files.

## Review it locally

Unzip the package and open **index.html** in a browser. Keep **assets** and **catalogue.js** beside it. Select the drawing on a released card to inspect its technical sheet. Search for “skis” to open DDL-001.

Each unreleased experiment shows a black card and a censored duck. The site omits these records from search, technical sheets, About and Field Observations. The source files and Git history remain public. Keep confidential material out of this repository.

## Edit the copy and links

Open **catalogue.js** in a plain-text editor or use the pencil button in GitHub. All three experiment titles, labels, one-liners, descriptions, divisions and destinations are there. Keep quotation marks, commas and brackets in place. Use curly quotation marks inside a sentence if necessary. Keep each experiment ID stable.

1. Publish one model page per experiment on Printables. Put the paired parts together in the same listing.
2. In the corresponding experiment, change the empty value after **printables** to its full public HTTPS model page address, between the quotation marks.
3. Save, refresh the page, then check the link. A blank or unrecognised address keeps the card black. An HTTPS Printables model URL reveals the drawing, technical sheet, search result and **View on Printables** link. Check that the model is public before adding the URL. The site checks its format only.
4. For a software release, find **software** in the same file. Copy the example row inside the brackets, remove the two leading slashes on the new row, then fill in its name, description and full Hugging Face model, dataset or Space page URL. More rows can be added later.
5. The field observations panel starts empty. Add approved observations manually using the example row in **observations**. Each must reference an existing experiment ID.

The browser title and search-engine description are at the top of **index.html**. If the contents change substantially, review those too. Keep credentials, private files and print models out of this public folder.

## Publish when ready

1. On a computer, sign in to [GitHub](https://github.com/new). Create a public repository called **doom-duck-labs**. GitHub Free requires a public repository for Pages. The repository and its history will be visible to others.
2. In the new repository use **uploading an existing file**, or **Add file → Upload files**. Drag the unzipped contents into the repository. The top level must show **index.html**, **catalogue.js**, **assets/** and **README.md**. Keep the files inside **assets/** together.
3. Commit the files to the default branch, usually **main**. Check the file list before enabling Pages.
4. To go live, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select **main** (or the branch used above), choose **/(root)** and click **Save**.
5. When the deployment finishes, use **Visit site** in Pages. The default project URL follows the pattern https://YOUR-USERNAME.github.io/doom-duck-labs/ . A domain is optional.
6. Recheck all three records and test each public destination. Later commits to the configured branch update the live site automatically.

[GitHub Pages setup](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) · [Uploading files](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository) · [Publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Assets

The five technical drawings are monochrome top and profile views of the parts. Inter and DM Mono are bundled locally with their SIL Open Font License texts in **assets/**. Keep those licence files with the fonts.

