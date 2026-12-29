---
title: Package management with Zypper
---

# Package management with Zypper

Zypper is the command-line package manager used by openSUSE.

![](/wiki-test/assets/20261229-155007.png)

## Common queries

```bash
zypper search firefox
zypper info firefox
zypper repos
```

## Updating Tumbleweed

A normal Tumbleweed distribution upgrade uses:

```bash
sudo zypper dup
```

Review the transaction before confirming it, particularly when third-party repositories are enabled.

See [Snapper basics](snapper.md) for a related administrative topic.

!!! warning "Repository conflicts"
    Packages from third-party repositories can introduce dependency or vendor conflicts. Resolve them deliberately rather than blindly accepting solver suggestions.
