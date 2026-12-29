# Wiki Test

An unofficial proof of concept for a Git-based openSUSE documentation wiki. This is a sandbox, not an official openSUSE service. The site contains original demonstration articles and a Markdown import of SDB:NVIDIA_drivers, attributed in the article.

- [Read the wiki](https://vertigo-red.github.io/wiki-test/)
- [Edit with Sveltia CMS](https://vertigo-red.github.io/wiki-test/admin/)

## Editing

All content lives in `docs/` as Markdown with YAML front matter. The CMS has folder collections for the three topic areas and a file collection for the home page. GitHub's built-in editor is also available on every article.

For CMS login, create a **fine-grained personal access token** restricted to this repository with **Contents: read and write**. Enter it only in the CMS's token dialog; never commit it or share it. The initial workflow saves straight to `main`. No OAuth server is configured.

## Local development

Requires Python 3.12+ and Node.js 24.

```sh
python -m venv .venv
. .venv/bin/activate
pip install -r requirements.txt
npm --prefix cms install
npm --prefix cms run build
mkdocs serve
```

The deployed CMS uses the GitHub backend even during local development. Upload URLs are configured for the GitHub Pages project subpath (`/wiki-test/`).

## Deployment

In Settings → Pages, select **GitHub Actions** as source (one-time setup). The included workflow builds the self-hosted CMS bundle, runs MkDocs, verifies the CMS output, and publishes the artifact after each push to `main`. Manual runs are possible from Actions.

The NVIDIA drivers article is a manual test import from a supplied MediaWiki source. Automatic upstream synchronization has not been enabled. No credentials are stored in this repository.
