#!/usr/bin/env python3
"""Decode the publicly distributed ODbL coastline into CSV. Standard library only."""
import base64
import csv
import json
import sys

def decode(key, value):
    x, y = map(int, key.split(":"))
    raw = base64.b64decode(value, validate=True)
    i = 0
    px = py = 0
    def read():
        nonlocal i
        n = 0
        for shift in range(0, 15, 7):
            if i >= len(raw):
                raise ValueError("Truncated value")
            b = raw[i]
            i += 1
            n |= (b & 127) << shift
            if b < 128:
                return n // 2 if n % 2 == 0 else -(n + 1) // 2
        raise ValueError("Invalid varint")
    while i < len(raw):
        ax, ay = px + read(), py + read()
        bx, by = ax + read(), ay + read()
        if not all(-32768 <= n <= 32767 for n in (ax, ay, bx, by)):
            raise ValueError("Invalid offset")
        yield x*10000+ax, y*10000+ay, x*10000+bx, y*10000+by
        px, py = bx, by

if len(sys.argv) != 3:
    raise SystemExit("Usage: python decode-coastline.py INPUT.json OUTPUT.csv")
with open(sys.argv[1], encoding="utf-8") as f:
    data = json.load(f)
if data["schemaVersion"] != 3 or data["license"] != "ODbL-1.0":
    raise ValueError("Unexpected database")
with open(sys.argv[2], "w", encoding="utf-8", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["tile", "lon1_e5", "lat1_e5", "lon2_e5", "lat2_e5"])
    for key, value in data["tiles"].items():
        for segment in decode(key, value):
            writer.writerow([key, *segment])
