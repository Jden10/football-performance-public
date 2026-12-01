#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Корпус по complex/contrast training и объёму плиометрики."""
import csv
import json
import os
import time
import urllib.parse
import urllib.request

UA = "football-performance-research/1.0 (mailto:research@example.org)"
HERE = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(HERE, "raw")
BASE = "https://www.ebi.ac.uk/europepmc/webservices/rest/search"
PAGE = 15

QUERIES = [
    ("complex-meta", 'TITLE_ABS:"complex training" AND (TITLE_ABS:"meta-analysis" OR TITLE_ABS:"systematic review")'),
    ("complex-power", 'TITLE_ABS:"complex training" AND (TITLE_ABS:"jump" OR TITLE_ABS:"power" OR TITLE_ABS:"sprint")'),
    ("contrast", 'TITLE_ABS:"contrast training" AND (TITLE_ABS:"strength" OR TITLE_ABS:"jump")'),
    ("pape-review", 'TITLE_ABS:"post-activation potentiation" AND (TITLE_ABS:"review" OR TITLE_ABS:"meta-analysis")'),
    ("pape-sprint", 'TITLE_ABS:"post-activation potentiation" AND TITLE_ABS:"sprint"'),
    ("plyo-volume", 'TITLE_ABS:"plyometric" AND (TITLE_ABS:"volume" OR TITLE_ABS:"dose" OR TITLE_ABS:"contacts")'),
    ("combined", 'TITLE_ABS:"combined" AND TITLE_ABS:"plyometric" AND TITLE_ABS:"resistance" AND TITLE_ABS:"training"'),
    ("rest-interval", 'TITLE_ABS:"complex training" AND (TITLE_ABS:"rest" OR TITLE_ABS:"recovery" OR TITLE_ABS:"interval")'),
]


def fetch(query):
    params = {
        "query": query, "format": "json", "resultType": "core",
        "pageSize": str(PAGE), "sort": "CITED desc",
    }
    url = BASE + "?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=40) as response:
        return json.loads(response.read().decode("utf-8", "replace"))


def clean(text):
    return " ".join((text or "").split())


def main():
    os.makedirs(RAW, exist_ok=True)
    records, seen = [], set()
    for label, query in QUERIES:
        try:
            data = fetch(query)
        except Exception as exc:  # noqa: BLE001
            print("ERR", label, exc)
            continue
        results = (data.get("resultList") or {}).get("result") or []
        print("%-14s %d" % (label, len(results)))
        for item in results:
            abstract = clean(item.get("abstractText", ""))
            if not abstract:
                continue
            title = clean(item.get("title", ""))
            key = (item.get("doi") or title).lower()
            if not key or key in seen:
                continue
            seen.add(key)
            records.append({
                "label": label,
                "pmid": item.get("pmid", ""),
                "doi": item.get("doi", ""),
                "title": title,
                "authors": item.get("authorString", ""),
                "journal": item.get("journalTitle", ""),
                "year": item.get("pubYear", ""),
                "cited": item.get("citedByCount", ""),
                "abstract": abstract,
            })
        time.sleep(0.3)

    with open(os.path.join(RAW, "corpus-complex.md"), "w", encoding="utf-8") as fh:
        fh.write("# Корпус: complex/contrast training\n\n")
        for i, r in enumerate(records, 1):
            fh.write("## %02d. %s\n\n" % (i, r["title"]))
            fh.write("- Авторы: %s\n- Журнал: %s, %s\n" % (r["authors"], r["journal"], r["year"]))
            fh.write("- DOI: %s | PMID: %s | цитирований: %s | запрос: %s\n\n"
                     % (r["doi"] or "-", r["pmid"] or "-", r["cited"], r["label"]))
            fh.write(r["abstract"] + "\n\n")

    with open(os.path.join(RAW, "corpus-complex.json"), "w", encoding="utf-8") as fh:
        json.dump(records, fh, ensure_ascii=False, indent=1)

    with open(os.path.join(RAW, "_dois_complex.csv"), "w", newline="", encoding="utf-8") as fh:
        writer = csv.writer(fh)
        writer.writerow(["doi"])
        for r in records:
            if r["doi"]:
                writer.writerow([r["doi"]])

    print("Всего:", len(records))


if __name__ == "__main__":
    main()
