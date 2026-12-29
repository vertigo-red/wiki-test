---
title: Snapper basics
---

# Snapper basics

Snapper can manage filesystem snapshots when configured for a supported filesystem such as Btrfs.

## Inspect available snapshots

```bash
sudo snapper list
sudo snapper list-configs
```

A snapshot is not a replacement for an independent backup. Data outside the snapshotted subvolume may not be included.

Read the [openSUSE documentation](https://doc.opensuse.org/) before attempting a system rollback.
