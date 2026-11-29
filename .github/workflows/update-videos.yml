#!/usr/bin/env python3
"""Fetch the latest videos of the BanglaToon Network channel and write videos.json."""
import json, os, sys, datetime, urllib.request
import xml.etree.ElementTree as ET

CHANNEL_ID = "UC1USCU8YyGKXcuIe-jC5n9w"
FEED = f"https://www.youtube.com/feeds/videos.xml?channel_id={CHANNEL_ID}"
LIMIT = 12
NS = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015"}

def load():
    path = os.environ.get("FEED_FILE")  # used for local tests
    if path:
        return open(path, "rb").read()
    req = urllib.request.Request(FEED, headers={"User-Agent": "Mozilla/5.0 (imaginexcreation.com video updater)"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()

def main():
    try:
        root = ET.fromstring(load())
    except Exception as e:
        print("Could not read the YouTube feed:", e)
        sys.exit(1)
    videos = []
    for entry in root.findall("a:entry", NS)[:LIMIT]:
        vid = entry.findtext("yt:videoId", default="", namespaces=NS)
        title = entry.findtext("a:title", default="", namespaces=NS).strip()
        published = entry.findtext("a:published", default="", namespaces=NS)
        if vid and title:
            videos.append({"id": vid, "title": title, "published": published})
    if not videos:
        print("The feed had no videos, keeping the old videos.json")
        sys.exit(1)
    out = {"updated": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"), "videos": videos}
    # only rewrite when the videos changed, so we do not make empty commits
    try:
        old = json.load(open("videos.json", encoding="utf-8"))
        if old.get("videos") == videos:
            print("No change")
            return
    except Exception:
        pass
    with open("videos.json", "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
        f.write("\n")
    print("Wrote", len(videos), "videos")

main()
