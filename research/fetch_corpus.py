#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Выгрузка корпуса абстрактов из Europe PMC.

Пишет:
    research/raw/corpus-Q1.md, corpus-Q2.md, corpus-Q3.md  (для чтения агентами)
    research/raw/corpus.json                                (сырые данные)

Запуск: python research/fetch_corpus.py
"""

import json
import os
import sys
import time
import urllib.parse
import urllib.request

UA = "football-performance-research/1.0 (mailto:research@example.org)"
HERE = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(HERE, "raw")
BASE = "https://www.ebi.ac.uk/europepmc/webservices/rest/search"
PAGE_SIZE = 20

QUERIES = {
    "Q1": [
        ("sprint-soccer",
         'TITLE_ABS:"sprint" AND TITLE_ABS:"soccer" AND (TITLE_ABS:"training" OR TITLE_ABS:"performance")'),
        ("cod-soccer",
         'TITLE_ABS:"change of direction" AND (TITLE_ABS:"soccer" OR TITLE_ABS:"football")'),
        ("deceleration",
         'TITLE_ABS:"deceleration" AND (TITLE_ABS:"soccer" OR TITLE_ABS:"team sport")'),
        ("resisted-sprint",
         '(TITLE_ABS:"resisted sprint" OR TITLE_ABS:"sled sprint")'),
        ("accel-mechanics",
         'TITLE_ABS:"acceleration" AND TITLE_ABS:"sprint" AND (TITLE_ABS:"kinematics" OR TITLE_ABS:"mechanics")'),
        ("agility", 'TITLE_ABS:"agility" AND TITLE_ABS:"soccer"'),
        ("repeated-sprint", 'TITLE_ABS:"repeated sprint" AND TITLE_ABS:"soccer"'),
    ],
    "Q2": [
        ("plyo-acl", 'TITLE_ABS:"plyometric" AND TITLE_ABS:"anterior cruciate ligament"'),
        ("plyo-soccer", 'TITLE_ABS:"plyometric" AND (TITLE_ABS:"soccer" OR TITLE_ABS:"football")'),
        ("limb-symmetry", 'TITLE_ABS:"limb symmetry" AND TITLE_ABS:"return to sport"'),
        ("nordic", 'TITLE_ABS:"nordic hamstring" AND (TITLE_ABS:"soccer" OR TITLE_ABS:"injury")'),
        ("eccentric-hamstring", 'TITLE_ABS:"eccentric" AND TITLE_ABS:"hamstring" AND TITLE_ABS:"strength"'),
        ("landing", 'TITLE_ABS:"landing" AND (TITLE_ABS:"mechanics" OR TITLE_ABS:"error") AND TITLE_ABS:"training"'),
        ("acl-rts", 'TITLE_ABS:"anterior cruciate ligament" AND TITLE_ABS:"return to sport" AND TITLE_ABS:"criteria"'),
    ],
    "Q3": [
        ("relative-strength", 'TITLE_ABS:"relative strength" AND TITLE_ABS:"squat"'),
        ("max-strength-speed", 'TITLE_ABS:"maximal strength" AND (TITLE_ABS:"sprint" OR TITLE_ABS:"change of direction")'),
        ("concurrent", 'TITLE_ABS:"concurrent training" AND (TITLE_ABS:"sprint" OR TITLE_ABS:"power" OR TITLE_ABS:"speed")'),
        ("periodization-soccer", 'TITLE_ABS:"periodization" AND TITLE_ABS:"soccer"'),
        ("preseason", 'TITLE_ABS:"pre-season" AND TITLE_ABS:"soccer" AND (TITLE_ABS:"strength" OR TITLE_ABS:"speed")'),
        ("taper", 'TITLE_ABS:"taper" AND (TITLE_ABS:"soccer" OR TITLE_ABS:"team sport")'),
        ("detraining", 'TITLE_ABS:"detraining" AND (TITLE_ABS:"strength" OR TITLE_ABS:"sprint")'),
        ("volume-maintenance", 'TITLE_ABS:"training volume" AND TITLE_ABS:"muscle" AND (TITLE_ABS:"maintenance" OR TITLE_ABS:"retention")'),
    ],
}


def fetch(query):
    params = {
        "query": query,
        "format": "json",
        "resultType": "core",
        "pageSize": str(PAGE_SIZE),
    }
    url = BASE + "?" + urllib.parse.urlencode(params)
    request = urllib.request.Request(
        url, headers={"User-Agent": UA, "Accept": "application/json"}
    )
    with urllib.request.urlopen(request, timeout=40) as response:
        return json.loads(response.read().decode("utf-8", "replace"))


def clean(text):
    if not text:
        return ""
    return " ".join(text.split())


def record(item, topic, label):
    return {
        "topic": topic,
        "query": label,
        "id": item.get("id", ""),
        "source": item.get("source", ""),
        "pmid": item.get("pmid", ""),
        "doi": item.get("doi", ""),
        "title": clean(item.get("title", "")),
        "authors": item.get("authorString", ""),
        "journal": item.get("journalTitle", ""),
        "year": item.get("pubYear", ""),
        "cited": item.get("citedByCount", ""),
        "pub_types": "; ".join(
            entry.get("name", "")
            for entry in (item.get("pubTypeList", {}).get("pubType") or [])
            if isinstance(entry, dict)
        ),
        "abstract": clean(item.get("abstractText", "")),
    }


def main():
    if not os.path.isdir(RAW):
        os.makedirs(RAW)

    store = {}
    for topic, queries in QUERIES.items():
        records, seen = [], set()
        for label, query in queries:
            try:
                data = fetch(query)
            except Exception as exc:  # noqa: BLE001
                print("ОШИБКА %s/%s: %s" % (topic, label, exc))
                continue
            results = (data.get("resultList") or {}).get("result") or []
            print("%s %-18s %d" % (topic, label, len(results)))
            for item in results:
                entry = record(item, topic, label)
                if not entry["abstract"]:
                    continue
                key = (entry["doi"] or entry["title"]).lower()
                if not key or key in seen:
                    continue
                seen.add(key)
                records.append(entry)
            time.sleep(0.3)

        store[topic] = records
        path = os.path.join(RAW, "corpus-%s.md" % topic)
        with open(path, "w", encoding="utf-8") as handle:
            handle.write("# Корпус %s: %d записей\n\n" % (topic, len(records)))
            handle.write("Источник: Europe PMC, сортировка по релевантности.\n\n")
            for index, entry in enumerate(records, 1):
                handle.write("## %s-%02d. %s\n\n" % (topic, index, entry["title"]))
                handle.write("- Авторы: %s\n" % entry["authors"])
                handle.write("- Журнал: %s, %s\n" % (entry["journal"], entry["year"]))
                handle.write("- DOI: %s | PMID: %s | цитирований: %s\n"
                             % (entry["doi"] or "-", entry["pmid"] or "-", entry["cited"]))
                handle.write("- Тип: %s\n" % (entry["pub_types"] or "-"))
                handle.write("- Запрос: %s\n\n" % entry["query"])
                handle.write("%s\n\n" % entry["abstract"])
        print("  -> %s" % path)

    with open(os.path.join(RAW, "corpus.json"), "w", encoding="utf-8") as handle:
        json.dump(store, handle, ensure_ascii=False, indent=1)

    total = sum(len(items) for items in store.values())
    print("\nВсего записей: %d" % total)
    return 0


if __name__ == "__main__":
    sys.exit(main())
