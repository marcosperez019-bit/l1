import os, zlib
repo = r"c:\proyecto\.git"
objects_dir = os.path.join(repo, 'objects')
for d in sorted(os.listdir(objects_dir)):
    if len(d) != 2:
        continue
    sub = os.path.join(objects_dir, d)
    if not os.path.isdir(sub):
        continue
    for fname in sorted(os.listdir(sub)):
        path = os.path.join(sub, fname)
        try:
            with open(path, 'rb') as fh:
                raw = fh.read()
            data = zlib.decompress(raw)
            header, _, content = data.partition(b'\x00')
            parts = header.split()
            if len(parts) >= 2:
                typ = parts[0].decode('utf-8', 'replace')
                size = parts[1].decode('utf-8', 'replace')
            else:
                typ = 'unknown'
                size = '0'
            print(f"{d+fname} {typ} {size} -> {repr(content[:200])[:200]}")
        except Exception as e:
            print(f"{d+fname} ERROR: {e}")
