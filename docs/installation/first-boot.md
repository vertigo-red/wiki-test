---
title: First boot checks
---

# First boot checks

After a new installation, verify the basic system state before installing additional desktop applications.

```bash
uname -r
lsblk -f
ip link
systemctl --failed
```

Review any failed units before assuming they are harmless. On a working system, keep notes about optional services you decide to enable.
