#!/usr/bin/env python3
"""Baut index.html aus src/shell.html und allen Inhaltsdateien in src/inhalte (alphabetisch)."""
import glob, os
root = os.path.dirname(os.path.abspath(__file__))
shell = open(os.path.join(root, "src/shell.html"), encoding="utf-8").read()
parts = []
for f in sorted(glob.glob(os.path.join(root, "src/inhalte/*.js"))):
    parts.append(f"/* ---- {os.path.basename(f)} ---- */\n" + open(f, encoding="utf-8").read())
out = shell.replace("/*@@INHALTE@@*/", "\n".join(parts))
import hashlib
out = out.replace("@@BUILD@@", hashlib.sha1(out.encode("utf-8")).hexdigest()[:10])
open(os.path.join(root, "index.html"), "w", encoding="utf-8").write(out)
print("index.html gebaut aus", len(parts), "Inhaltsdateien")
