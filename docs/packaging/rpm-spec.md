---
title: RPM spec basics
---

# RPM spec basics

An RPM spec describes how a package is built and installed, and which files belong to the result.

## Typical sections

| Section | Purpose |
| --- | --- |
| Metadata | Name, version, release and license |
| `%prep` | Unpack and prepare sources |
| `%build` | Compile or build |
| `%install` | Install into the build root |
| `%files` | Declare packaged files |

This is a conceptual example, not a complete spec for an actual application.

For packaging policy and build resources, refer to the official [openSUSE wiki](https://en.opensuse.org/Portal:Packaging).
