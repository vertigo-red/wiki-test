# Documentation conventions

- This repository is a test of a Git-based wiki; article content is under `docs/`.
- Use Markdown and YAML front matter with a `title` field.
- Place new articles in `installation/`, `administration/` or `packaging/` under `docs/`.
- Use relative links to Markdown files and relative internal references where practical.
- Keep article file names stable so deployed URLs do not change unexpectedly.
- Verify commands, avoid fabricating technical facts, and clearly label examples.
- Before submitting, run `mkdocs build --strict`. Keep tokens and any secrets out of Git.
- Do not automatically import or synchronize the official openSUSE Wiki without a separate task.
