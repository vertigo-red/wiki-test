---
title: Home
---

# openSUSE Wiki — Test

A small, unofficial documentation sandbox to test editing articles in Git and through a visual CMS. The site contains original examples and a test import of an openSUSE Wiki article.

[Open the visual editor](admin/index.html){ .md-button .md-button--primary }
[View source on GitHub](https://github.com/vertigo-red/wiki-test){ .md-button }

## Browse the wiki

<div class="grid cards" markdown>

-   :material-laptop: **Installation**

    ---

    Start with Tumbleweed and prepare an installation.

    [Installation checklist](installation/getting-started.md)

-   :material-console: **System administration**

    ---

    Maintain an installation using Zypper and Btrfs.

    [Package management](administration/zypper.md) · [NVIDIA drivers](administration/nvidia-drivers.md)

-   :material-package-variant: **RPM packaging**

    ---

    Learn the structure of an RPM spec and a build workflow.

    [RPM spec basics](packaging/rpm-spec.md)

</div>

## Contributing

Use the pencil icon on an article to edit its Markdown on GitHub, or use the CMS above to edit visually. Saving in the CMS creates a commit in the test repository. GitHub Actions then rebuilds this website.

!!! note "Proof of concept"
    This is not the official openSUSE Wiki. There is no automatic upstream synchronization yet. These pages are intended to demonstrate navigation, search, formatting and editability.
