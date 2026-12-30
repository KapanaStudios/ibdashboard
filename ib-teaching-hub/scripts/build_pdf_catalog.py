#!/usr/bin/env python3
"""Generate ib-teaching-hub/shared/pdf-catalog.json from verified current-syllabus IB Docs links."""

from __future__ import annotations

import json
import re
from pathlib import Path
from urllib.parse import quote

REPO = Path(__file__).resolve().parents[2]
HUB = REPO / "ib-teaching-hub"
OUT = HUB / "shared" / "pdf-catalog.json"

IBDOCS = "https://ibdocs.re"


def ibdocs_direct_pdf(session: str, group: str, text: str) -> str | None:
    m = re.match(r"^(May|November)\s+(20\d\d)$", session)
    if not m:
        return None
    year = m.group(2)
    fname = text.strip().replace(" ", "_") + ".pdf"
    path = f"IB PAST PAPERS - YEAR/{year} Examination Session/{session} Examination Session/{group}/{fname}"
    return f"{IBDOCS}/p/{quote(path)}"


def session_sort_key(session: str) -> tuple[int, int, str]:
    s = session.strip()
    if "specimen" in s.lower():
        ym = re.search(r"20\d\d", s)
        return (1, int(ym.group(0)) if ym else 0, s)
    if "M26" in s or "May 2026" in s:
        return (2026, 5, s)
    m = re.match(r"^(May|November)\s+(20\d\d)$", s)
    if m:
        return (int(m.group(2)), 11 if m.group(1) == "November" else 5, s)
    if "N24" in s:
        return (2024, 10, s)
    if "M23" in s:
        return (2023, 4, s)
    return (0, 0, s)


def normalize_session(session: str) -> tuple[str, int]:
    s = session.strip()
    if s == "More Papers M26":
        return "May 2026", 2026
    if s == "More Papers N24":
        return "November 2024", 2024
    if s == "More Papers M23":
        return "May 2023", 2023
    ym = re.search(r"20\d\d", s)
    return s, int(ym.group(0)) if ym else 0


def slugify(value: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", value.lower()).strip("-")


def build_physics() -> dict:
    # Exact verified links from ib-physics-presenter/src/library.html (2025 syllabus)
    spec_pdf = f"{IBDOCS}/p/IB%20SPECIMEN%20PAPERS/Group%204%20-%20Sciences/Physics/Specimen%20Papers%202025%20-%20English.pdf"
    items = [
        {
            "id": "physics-specimen-2025-1a",
            "syllabus": "current",
            "paperType": "1A",
            "session": "2025 Specimen",
            "year": 2025,
            "level": "HL",
            "zone": "",
            "title": "Paper 1A · Specimen",
            "paperUrl": f"{spec_pdf}#page=4",
            "markschemeUrl": f"{spec_pdf}#page=26",
            "paperPage": 4,
            "msPage": 26,
            "source": "ibdocs",
        },
        {
            "id": "physics-specimen-2025-1b",
            "syllabus": "current",
            "paperType": "1B",
            "session": "2025 Specimen",
            "year": 2025,
            "level": "HL",
            "zone": "",
            "title": "Paper 1B · Specimen",
            "paperUrl": f"{spec_pdf}#page=30",
            "markschemeUrl": f"{spec_pdf}#page=40",
            "paperPage": 30,
            "msPage": 40,
            "source": "ibdocs",
        },
        {
            "id": "physics-specimen-2025-2",
            "syllabus": "current",
            "paperType": "2",
            "session": "2025 Specimen",
            "year": 2025,
            "level": "HL",
            "zone": "",
            "title": "Paper 2 · Specimen",
            "paperUrl": f"{spec_pdf}#page=46",
            "markschemeUrl": f"{spec_pdf}#page=76",
            "paperPage": 46,
            "msPage": 76,
            "source": "ibdocs",
        },
    ]

    # May 2026 (More Papers M26)
    m26_base = f"{IBDOCS}/p/IB%20PAST%20PAPERS%20-%20YEAR/2026%20Examination%20Session/More%20Papers%20M26/"
    for ptype, zone, note in [
        ("1A", "TZB", "Annotated scan"),
        ("1A", "TZC", "Scanned copy"),
        ("1B", "TZB", "Scanned copy"),
        ("1B", "TZC", "Scanned copy"),
        ("2", "TZB", "Scanned copy"),
        ("2", "TZC", "Scanned copy"),
    ]:
        fname = quote(f"Physics HL Paper {ptype} {zone}.pdf")
        items.append({
            "id": f"physics-may-2026-{ptype.lower()}-{zone.lower()}",
            "syllabus": "current",
            "paperType": ptype,
            "session": "May 2026",
            "year": 2026,
            "level": "HL",
            "zone": zone,
            "title": f"Paper {ptype} · {zone}",
            "note": note,
            "paperUrl": m26_base + fname,
            "source": "ibdocs",
        })

    # Nov 2025 & May 2025
    for session, zones in [("November 2025", ["TZ1", "TZ3"]), ("May 2025", ["TZ1", "TZ2", "TZ3"])]:
        for ptype in ("1A", "1B", "2"):
            for zone in zones:
                p_text = f"Physics paper {ptype} {zone} HL"
                m_text = f"Physics paper {ptype} {zone} HL markscheme"
                items.append({
                    "id": slugify(f"physics-{session}-{ptype}-{zone}"),
                    "syllabus": "current",
                    "paperType": ptype,
                    "session": session,
                    "year": 2025,
                    "level": "HL",
                    "zone": zone,
                    "title": f"Paper {ptype} · {zone}",
                    "paperUrl": ibdocs_direct_pdf(session, "Experimental sciences", p_text),
                    "markschemeUrl": ibdocs_direct_pdf(session, "Experimental sciences", m_text),
                    "source": "ibdocs",
                })

    return {
        "slug": "physics",
        "syllabusNote": "2025 syllabus · English HL papers and markschemes",
        "ibdocsCatalogUrl": f"{IBDOCS}/past-papers-by-subject/physics",
        "paperTypes": [
            {"id": "1A", "code": "P1A", "label": "Paper 1A", "subtitle": "Multiple choice · 40 Qs", "durationMin": 45},
            {"id": "1B", "code": "P1B", "label": "Paper 1B", "subtitle": "Data-based & experimental", "durationMin": 60},
            {"id": "2", "code": "P2", "label": "Paper 2", "subtitle": "Extended response", "durationMin": 150},
        ],
        "items": items,
    }


def build_chemistry() -> dict:
    spec_pdf = f"{IBDOCS}/p/IB%20SPECIMEN%20PAPERS/Group%204%20-%20Sciences/Chemistry/Specimen%20Papers%202025%20-%20English.pdf"
    spec_doc = f"{IBDOCS}/documents/specimen-papers-2025-english-b1f3bfa2348dcbf3"
    items = [
        {
            "id": "chemistry-specimen-2025-1a",
            "syllabus": "current",
            "paperType": "1A",
            "session": "2025 Specimen",
            "year": 2025,
            "level": "HL",
            "zone": "",
            "title": "2025 Specimen Booklet (P1A, P1B, P2 + MS)",
            "paperUrl": spec_pdf,
            "paperDocUrl": spec_doc,
            "source": "ibdocs",
        },
        {
            "id": "chemistry-specimen-2025-1b",
            "syllabus": "current",
            "paperType": "1B",
            "session": "2025 Specimen",
            "year": 2025,
            "level": "HL",
            "zone": "",
            "title": "2025 Specimen Booklet (P1A, P1B, P2 + MS)",
            "paperUrl": spec_pdf,
            "paperDocUrl": spec_doc,
            "source": "ibdocs",
        },
        {
            "id": "chemistry-specimen-2025-2",
            "syllabus": "current",
            "paperType": "2",
            "session": "2025 Specimen",
            "year": 2025,
            "level": "HL",
            "zone": "",
            "title": "2025 Specimen Booklet (P1A, P1B, P2 + MS)",
            "paperUrl": spec_pdf,
            "paperDocUrl": spec_doc,
            "source": "ibdocs",
        },
    ]

    # More Papers M26
    m26_docs = [
        ("1A", "TZA", "Chemistry HL Paper 1A TZA", "/documents/chemistry-hl-paper-1a-tza-c2759cf3a46ed7a4"),
        ("1B", "TZA", "Chemistry HL Paper 1B TZA", "/documents/chemistry-hl-paper-1b-tza-58bf33cfbb3e58fd"),
    ]
    for ptype, zone, text, href in m26_docs:
        items.append({
            "id": f"chemistry-may-2026-{ptype.lower()}-{zone.lower()}",
            "syllabus": "current",
            "paperType": ptype,
            "session": "May 2026",
            "year": 2026,
            "level": "HL",
            "zone": zone,
            "title": f"Paper {ptype} · {zone}",
            "note": "Unverified scan",
            "paperUrl": f"{IBDOCS}/p/{quote(f'IB PAST PAPERS - YEAR/2026 Examination Session/More Papers M26/{text}.pdf')}",
            "paperDocUrl": f"{IBDOCS}{href}",
            "source": "ibdocs",
        })

    # Nov 2025 & May 2025 verified doc links
    chem_docs = {
        ("November 2025", "1A", "TZ1"): (
            "/documents/chemistry-paper-1a-tz1-hl-d43ab980cb52154e",
            "/documents/chemistry-paper-1a-tz1-hl-markscheme-94c59f481995be71",
        ),
        ("November 2025", "1A", "TZ3"): (
            "/documents/chemistry-paper-1a-tz3-hl-7cb001d272fa58a8",
            "/documents/chemistry-paper-1a-tz3-hl-markscheme-99d27d7497731bb3",
        ),
        ("November 2025", "1B", "TZ1"): (
            "/documents/chemistry-paper-1b-tz1-hl-789015a359578275",
            "/documents/chemistry-paper-1b-tz1-hl-markscheme-56657a5a6ee6f248",
        ),
        ("November 2025", "1B", "TZ3"): (
            "/documents/chemistry-paper-1b-tz3-hl-dafac93b9a5e52e3",
            "/documents/chemistry-paper-1b-tz3-hl-markscheme-cc0614b32d333246",
        ),
        ("November 2025", "2", "TZ1"): (
            "/documents/chemistry-paper-2-tz1-hl-12a36803725d39c4",
            "/documents/chemistry-paper-2-tz1-hl-markscheme-1199c6f4a0c2e9ef",
        ),
        ("November 2025", "2", "TZ3"): (
            "/documents/chemistry-paper-2-tz3-hl-a6be6042b45d504a",
            "/documents/chemistry-paper-2-tz3-hl-markscheme-38ebcbb31f9dfccd",
        ),
        ("May 2025", "1A", "TZ1"): (
            "/documents/chemistry-paper-1a-tz1-hl-63ac1f07044ef2b7",
            "/documents/chemistry-paper-1a-tz1-hl-markscheme-11446666fb8d9aca",
        ),
        ("May 2025", "1A", "TZ2"): (
            "/documents/chemistry-paper-1a-tz2-hl-b4a8e83feb9f3c64",
            "/documents/chemistry-paper-1a-tz2-hl-markscheme-df48e708da22484f",
        ),
        ("May 2025", "1A", "TZ3"): (
            "/documents/chemistry-paper-1a-tz3-hl-763353debd8ded39",
            "/documents/chemistry-paper-1a-tz3-hl-markscheme-f75d775d34acda8c",
        ),
        ("May 2025", "1B", "TZ1"): (
            "/documents/chemistry-paper-1b-tz1-hl-39350d7a73383dbc",
            "/documents/chemistry-paper-1b-tz1-hl-markscheme-80af1b1a382b3a47",
        ),
        ("May 2025", "1B", "TZ2"): (
            "/documents/chemistry-paper-1b-tz2-hl-66be845f21592eef",
            "/documents/chemistry-paper-1b-tz2-hl-markscheme-a6928fe655d67102",
        ),
        ("May 2025", "1B", "TZ3"): (
            "/documents/chemistry-paper-1b-tz3-hl-3a225f1642d16c62",
            "/documents/chemistry-paper-1b-tz3-hl-markscheme-5d15e432168dafa5",
        ),
        ("May 2025", "2", "TZ1"): (
            "/documents/chemistry-paper-2-tz1-hl-1ea6a431b186aca7",
            "/documents/chemistry-paper-2-tz1-hl-markscheme-53a40236dced1f7a",
        ),
        ("May 2025", "2", "TZ2"): (
            "/documents/chemistry-paper-2-tz2-hl-7a663472877b1f54",
            "/documents/chemistry-paper-2-tz2-hl-markscheme-763713f37d11e3bf",
        ),
        ("May 2025", "2", "TZ3"): (
            "/documents/chemistry-paper-2-tz3-hl-3985560e0984a1a9",
            "/documents/chemistry-paper-2-tz3-hl-markscheme-c02a1155fcf2197c",
        ),
    }

    for (session, ptype, zone), (p_href, m_href) in chem_docs.items():
        p_text = f"Chemistry paper {ptype} {zone} HL"
        m_text = f"Chemistry paper {ptype} {zone} HL markscheme"
        items.append({
            "id": slugify(f"chemistry-{session}-{ptype}-{zone}"),
            "syllabus": "current",
            "paperType": ptype,
            "session": session,
            "year": 2025,
            "level": "HL",
            "zone": zone,
            "title": f"Paper {ptype} · {zone}",
            "paperUrl": ibdocs_direct_pdf(session, "Experimental sciences", p_text),
            "paperDocUrl": f"{IBDOCS}{p_href}",
            "markschemeUrl": ibdocs_direct_pdf(session, "Experimental sciences", m_text),
            "markschemeDocUrl": f"{IBDOCS}{m_href}",
            "source": "ibdocs",
        })

    return {
        "slug": "chemistry",
        "syllabusNote": "2025 syllabus · English HL papers and markschemes",
        "ibdocsCatalogUrl": f"{IBDOCS}/past-papers-by-subject/chemistry",
        "paperTypes": [
            {"id": "1A", "code": "P1A", "label": "Paper 1A", "subtitle": "Multiple choice · 40 Qs", "durationMin": 45},
            {"id": "1B", "code": "P1B", "label": "Paper 1B", "subtitle": "Data-based & experimental", "durationMin": 60},
            {"id": "2", "code": "P2", "label": "Paper 2", "subtitle": "Extended response", "durationMin": 150},
        ],
        "items": items,
    }


def pair_doc_rows(subject: str, group: str, rows: list[dict], default_level: str = "HL") -> list[dict]:
    paired: dict[tuple, dict] = {}
    for row in rows:
        raw_session = row["session"]
        session, year = normalize_session(raw_session)
        text = row["text"]
        href = row["href"]
        is_ms = "markscheme" in text.lower()

        pm = re.search(r"paper\s+(\d[AB]?)", text, re.I)
        if not pm:
            continue
        ptype = pm.group(1).upper()

        zm = re.search(r"\b(TZ[123ABC](?:&B)?)\b", text, re.I)
        zone = zm.group(1).upper() if zm else ""

        lm = re.search(r"\b(HLSL|HL|SL)\b", text)
        level = lm.group(1) if lm else default_level

        # For English A, markschemes are combined HLSL and shared across HL & SL
        key = (session, ptype, zone, level if not (subject == "english" and is_ms) else "HLSL")
        direct = ibdocs_direct_pdf(raw_session, group, text)
        if not direct and raw_session == "More Papers M26":
            direct = f"{IBDOCS}/p/{quote(f'IB PAST PAPERS - YEAR/2026 Examination Session/More Papers M26/{text}.pdf')}"

        if subject == "english" and is_ms:
            # Attach to both HL and SL entries after loop
            paired[("MS_SHARED", session, ptype, zone)] = {
                "markschemeUrl": direct or f"{IBDOCS}{href}",
                "markschemeDocUrl": f"{IBDOCS}{href}",
            }
            continue

        entry = paired.setdefault(key, {
            "id": slugify(f"{subject}-{session}-{ptype}-{zone}-{level}"),
            "syllabus": "current",
            "paperType": ptype,
            "session": session,
            "year": year,
            "level": level,
            "zone": zone,
            "title": " · ".join([p for p in [f"Paper {ptype}", zone, level if subject in ("math-ai", "computer-science", "english") else ""] if p]),
            "source": "ibdocs",
        })
        if raw_session.startswith("More Papers"):
            entry["note"] = "Unverified scan" if "M26" in raw_session else "Additional copy"
        if is_ms:
            entry["markschemeUrl"] = direct or f"{IBDOCS}{href}"
            entry["markschemeDocUrl"] = f"{IBDOCS}{href}"
        else:
            entry["paperUrl"] = direct or f"{IBDOCS}{href}"
            entry["paperDocUrl"] = f"{IBDOCS}{href}"

    # Attach shared English HLSL markschemes to matching HL/SL paper 1 items
    out = []
    for k, v in paired.items():
        if k[0] == "MS_SHARED":
            continue
        if subject == "english" and "markschemeUrl" not in v:
            ms = paired.get(("MS_SHARED", v["session"], v["paperType"], v["zone"]))
            if ms:
                v.update(ms)
        if "paperUrl" in v or "paperDocUrl" in v:
            out.append(v)

    out.sort(key=lambda x: (*session_sort_key(x["session"]), x["paperType"], x["zone"], x["level"]), reverse=True)
    return out


def build_math_aa() -> dict:
    spec_pdf = f"{IBDOCS}/p/IB%20SPECIMEN%20PAPERS/Group%205%20-%20Mathematics/Analysis%20and%20Approaches/Specimen%20Papers%202021%20-%20English.pdf"
    spec_doc = f"{IBDOCS}/documents/specimen-papers-2021-english-b3ca9476a7e0386e"
    rows = [
        {"session": "More Papers M26", "text": "Math AAHL Paper 1 TZA", "href": "/documents/math-aahl-paper-1-tza-c25a664b1722da0b"},
        {"session": "More Papers M26", "text": "Math AAHL Paper 2 TZA", "href": "/documents/math-aahl-paper-2-tza-8e5b2157c22e3ebe"},
        {"session": "More Papers M26", "text": "Math AAHL Paper 3 TZA", "href": "/documents/math-aahl-paper-3-tza-f68917f72c934679"},
        {"session": "November 2025", "text": "Mathematics analysis and approaches paper 1 TZ1 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz1-hl-015817202a3b04d8"},
        {"session": "November 2025", "text": "Mathematics analysis and approaches paper 1 TZ1 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz1-hl-markscheme-004cfcf520c18663"},
        {"session": "November 2025", "text": "Mathematics analysis and approaches paper 1 TZ3 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz3-hl-f6d8359dbd6bcffe"},
        {"session": "November 2025", "text": "Mathematics analysis and approaches paper 1 TZ3 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz3-hl-markscheme-64903168768c8161"},
        {"session": "November 2025", "text": "Mathematics analysis and approaches paper 2 TZ1 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz1-hl-bce7b9beaeeb07c3"},
        {"session": "November 2025", "text": "Mathematics analysis and approaches paper 2 TZ1 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz1-hl-markscheme-4a994f469e40e3e6"},
        {"session": "November 2025", "text": "Mathematics analysis and approaches paper 2 TZ3 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz3-hl-4e30e09b32ef4fd5"},
        {"session": "November 2025", "text": "Mathematics analysis and approaches paper 2 TZ3 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz3-hl-markscheme-9f67750fbc0e4568"},
        {"session": "November 2025", "text": "Mathematics analysis and approaches paper 3 TZ1 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-3-tz1-hl-0e6af22cac5e549a"},
        {"session": "November 2025", "text": "Mathematics analysis and approaches paper 3 TZ1 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-3-tz1-hl-markscheme-51293770c67f99dd"},
        {"session": "November 2025", "text": "Mathematics analysis and approaches paper 3 TZ3 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-3-tz3-hl-7f3e5454ff97f6d4"},
        {"session": "November 2025", "text": "Mathematics analysis and approaches paper 3 TZ3 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-3-tz3-hl-markscheme-d5748628f0de263f"},
        {"session": "May 2025", "text": "Mathematics analysis and approaches paper 1 TZ1 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz1-hl-681eeae258a88463"},
        {"session": "May 2025", "text": "Mathematics analysis and approaches paper 1 TZ1 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz1-hl-markscheme-6b44c07a1a2652c6"},
        {"session": "May 2025", "text": "Mathematics analysis and approaches paper 1 TZ2 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz2-hl-f621e0d7bbb8de30"},
        {"session": "May 2025", "text": "Mathematics analysis and approaches paper 1 TZ2 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz2-hl-markscheme-164e4bc8945d8ffb"},
        {"session": "May 2025", "text": "Mathematics analysis and approaches paper 1 TZ3 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz3-hl-05b4374a17a1b3f5"},
        {"session": "May 2025", "text": "Mathematics analysis and approaches paper 1 TZ3 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz3-hl-markscheme-f5a426215bda12c8"},
        {"session": "May 2025", "text": "Mathematics analysis and approaches paper 2 TZ1 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz1-hl-c14608a35e1cccf8"},
        {"session": "May 2025", "text": "Mathematics analysis and approaches paper 2 TZ1 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz1-hl-markscheme-ccee68d70722f1c3"},
        {"session": "May 2025", "text": "Mathematics analysis and approaches paper 2 TZ2 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz2-hl-6538e2c1ec61416b"},
        {"session": "May 2025", "text": "Mathematics analysis and approaches paper 2 TZ2 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz2-hl-markscheme-cf4bcfa3d4acfc8e"},
        {"session": "May 2025", "text": "Mathematics analysis and approaches paper 2 TZ3 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz3-hl-0a2361f80482b49e"},
        {"session": "May 2025", "text": "Mathematics analysis and approaches paper 2 TZ3 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz3-hl-markscheme-cefdd24232618d41"},
        {"session": "May 2025", "text": "Mathematics analysis and approaches paper 3 TZ1 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-3-tz1-hl-0e8f1f0a67b288b1"},
        {"session": "May 2025", "text": "Mathematics analysis and approaches paper 3 TZ1 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-3-tz1-hl-markscheme-d7c590b7494697c4"},
        {"session": "May 2025", "text": "Mathematics analysis and approaches paper 3 TZ2 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-3-tz2-hl-e871cd0af15dfda2"},
        {"session": "May 2025", "text": "Mathematics analysis and approaches paper 3 TZ2 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-3-tz2-hl-markscheme-b966460ac71cf1e5"},
        {"session": "May 2025", "text": "Mathematics analysis and approaches paper 3 TZ3 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-3-tz3-hl-c1edf258bac5e12f"},
        {"session": "May 2025", "text": "Mathematics analysis and approaches paper 3 TZ3 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-3-tz3-hl-markscheme-248babc537517342"},
        {"session": "November 2024", "text": "Mathematics analysis and approaches paper 1 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-1-hl-4590e53211903b4f"},
        {"session": "November 2024", "text": "Mathematics analysis and approaches paper 1 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-1-hl-markscheme-898d4e852c0bbb22"},
        {"session": "November 2024", "text": "Mathematics analysis and approaches paper 2 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-2-hl-fb38de68717cd53a"},
        {"session": "November 2024", "text": "Mathematics analysis and approaches paper 2 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-2-hl-markscheme-fc4b4a6f5989d83d"},
        {"session": "November 2024", "text": "Mathematics analysis and approaches paper 3 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-3-hl-f8f324a4533b72d9"},
        {"session": "November 2024", "text": "Mathematics analysis and approaches paper 3 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-3-hl-markscheme-f380469d7107a7ec"},
        {"session": "May 2024", "text": "Mathematics analysis and approaches paper 1 TZ1 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz1-hl-81c47da730af9ce6"},
        {"session": "May 2024", "text": "Mathematics analysis and approaches paper 1 TZ1 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz1-hl-markscheme-2217d416f68236a9"},
        {"session": "May 2024", "text": "Mathematics analysis and approaches paper 1 TZ2 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz2-hl-292742fdbdd918a5"},
        {"session": "May 2024", "text": "Mathematics analysis and approaches paper 1 TZ2 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz2-hl-markscheme-0214a28893d095f8"},
        {"session": "May 2024", "text": "Mathematics analysis and approaches paper 2 TZ1 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz1-hl-d42ae38bd561d8ab"},
        {"session": "May 2024", "text": "Mathematics analysis and approaches paper 2 TZ1 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz1-hl-markscheme-165a48fb2c3fcece"},
        {"session": "May 2024", "text": "Mathematics analysis and approaches paper 2 TZ2 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz2-hl-da577f1b70691338"},
        {"session": "May 2024", "text": "Mathematics analysis and approaches paper 2 TZ2 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz2-hl-markscheme-3183efd223b65903"},
        {"session": "May 2024", "text": "Mathematics analysis and approaches paper 3 TZ1 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-3-tz1-hl-05153c23f4f9c170"},
        {"session": "May 2024", "text": "Mathematics analysis and approaches paper 3 TZ1 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-3-tz1-hl-markscheme-74a71235d8c90d3b"},
        {"session": "May 2024", "text": "Mathematics analysis and approaches paper 3 TZ2 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-3-tz2-hl-88ca5e7664e49ba3"},
        {"session": "May 2024", "text": "Mathematics analysis and approaches paper 3 TZ2 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-3-tz2-hl-markscheme-9076f1c751af1c06"},
        {"session": "November 2023", "text": "Mathematics analysis and approaches paper 1 TZ1 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz1-hl-e0f4d97571583465"},
        {"session": "November 2023", "text": "Mathematics analysis and approaches paper 1 TZ1 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz1-hl-markscheme-06663b8d9dbd51b8"},
        {"session": "November 2023", "text": "Mathematics analysis and approaches paper 1 TZ2 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz2-hl-ebdc3e9c367df7a6"},
        {"session": "November 2023", "text": "Mathematics analysis and approaches paper 1 TZ2 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz2-hl-markscheme-e732bd45e7e65469"},
        {"session": "November 2023", "text": "Mathematics analysis and approaches paper 2 TZ1 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz1-hl-9c5894317da56f74"},
        {"session": "November 2023", "text": "Mathematics analysis and approaches paper 2 TZ1 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz1-hl-markscheme-c3dbef2e1567d61f"},
        {"session": "November 2023", "text": "Mathematics analysis and approaches paper 2 TZ2 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz2-hl-f31adb61c00d4147"},
        {"session": "November 2023", "text": "Mathematics analysis and approaches paper 2 TZ2 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz2-hl-markscheme-4db6c59b7ba3c0da"},
        {"session": "November 2023", "text": "Mathematics analysis and approaches paper 3 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-3-hl-e757e1c8448a9e11"},
        {"session": "November 2023", "text": "Mathematics analysis and approaches paper 3 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-3-hl-markscheme-eb6d2f6da127c7e4"},
        {"session": "May 2023", "text": "Mathematics analysis and approaches paper 1 TZ1 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz1-hl-7a9dbc60c9cd8480"},
        {"session": "May 2023", "text": "Mathematics analysis and approaches paper 1 TZ1 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz1-hl-markscheme-252c67a5b056124b"},
        {"session": "May 2023", "text": "Mathematics analysis and approaches paper 1 TZ2 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz2-hl-aef4915afaa3e2b3"},
        {"session": "May 2023", "text": "Mathematics analysis and approaches paper 1 TZ2 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz2-hl-markscheme-33bdf4a86108bb96"},
        {"session": "May 2023", "text": "Mathematics analysis and approaches paper 2 TZ1 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz1-hl-bca7917d221c1d41"},
        {"session": "May 2023", "text": "Mathematics analysis and approaches paper 2 TZ1 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz1-hl-markscheme-ed9530511bc92c54"},
        {"session": "May 2023", "text": "Mathematics analysis and approaches paper 2 TZ2 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz2-hl-9a882c12fe10bd32"},
        {"session": "May 2023", "text": "Mathematics analysis and approaches paper 2 TZ2 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz2-hl-markscheme-dec4f4a80abc0735"},
        {"session": "May 2023", "text": "Mathematics analysis and approaches paper 3 TZ1 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-3-tz1-hl-8e66caec1b7994b6"},
        {"session": "May 2023", "text": "Mathematics analysis and approaches paper 3 TZ1 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-3-tz1-hl-markscheme-56d390862084f139"},
        {"session": "May 2023", "text": "Mathematics analysis and approaches paper 3 TZ2 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-3-tz2-hl-dffe72d9924e33f5"},
        {"session": "May 2023", "text": "Mathematics analysis and approaches paper 3 TZ2 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-3-tz2-hl-markscheme-72260fb91a4392c8"},
        {"session": "November 2022", "text": "Mathematics analysis and approaches paper 1 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-1-hl-b376819889f67f9f"},
        {"session": "November 2022", "text": "Mathematics analysis and approaches paper 1 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-1-hl-markscheme-643ba7c4d8b638f2"},
        {"session": "November 2022", "text": "Mathematics analysis and approaches paper 2 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-2-hl-488c3cc411ec36ca"},
        {"session": "November 2022", "text": "Mathematics analysis and approaches paper 2 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-2-hl-markscheme-742c30894d2ee44d"},
        {"session": "November 2022", "text": "Mathematics analysis and approaches paper 3 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-3-hl-81fc7f8620ccba69"},
        {"session": "November 2022", "text": "Mathematics analysis and approaches paper 3 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-3-hl-markscheme-7039147b981e103c"},
        {"session": "May 2022", "text": "Mathematics analysis and approaches paper 1 TZ1 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz1-hl-3adcc3519f13de56"},
        {"session": "May 2022", "text": "Mathematics analysis and approaches paper 1 TZ1 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz1-hl-markscheme-c7b6e2f2eef36899"},
        {"session": "May 2022", "text": "Mathematics analysis and approaches paper 1 TZ2 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz2-hl-dcd53c96a8bca915"},
        {"session": "May 2022", "text": "Mathematics analysis and approaches paper 1 TZ2 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz2-hl-markscheme-40b587db68dadea8"},
        {"session": "May 2022", "text": "Mathematics analysis and approaches paper 2 TZ1 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz1-hl-69628f16d54b745b"},
        {"session": "May 2022", "text": "Mathematics analysis and approaches paper 2 TZ1 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz1-hl-markscheme-999ba56986f03afe"},
        {"session": "May 2022", "text": "Mathematics analysis and approaches paper 2 TZ2 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz2-hl-7160481470ce08a8"},
        {"session": "May 2022", "text": "Mathematics analysis and approaches paper 2 TZ2 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz2-hl-markscheme-e2d0f425f2ebabb3"},
        {"session": "May 2022", "text": "Mathematics analysis and approaches paper 3 TZ1 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-3-tz1-hl-d60e572d95931920"},
        {"session": "May 2022", "text": "Mathematics analysis and approaches paper 3 TZ1 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-3-tz1-hl-markscheme-0e4974cdaf18122b"},
        {"session": "May 2022", "text": "Mathematics analysis and approaches paper 3 TZ2 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-3-tz2-hl-a3fd7588fe9da6d3"},
        {"session": "May 2022", "text": "Mathematics analysis and approaches paper 3 TZ2 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-3-tz2-hl-markscheme-fb8afeb40e87bb76"},
        {"session": "November 2021", "text": "Mathematics analysis and approaches paper 1 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-1-hl-caa98242b6b91e97"},
        {"session": "November 2021", "text": "Mathematics analysis and approaches paper 1 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-1-hl-markscheme-025fc2c7769b506a"},
        {"session": "November 2021", "text": "Mathematics analysis and approaches paper 2 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-2-hl-edf184463fa4dd02"},
        {"session": "November 2021", "text": "Mathematics analysis and approaches paper 2 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-2-hl-markscheme-71d77c2e15c66805"},
        {"session": "November 2021", "text": "Mathematics analysis and approaches paper 3 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-3-hl-bf8d7a5640465ba1"},
        {"session": "November 2021", "text": "Mathematics analysis and approaches paper 3 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-3-hl-markscheme-2b6980cdbde8adf4"},
        {"session": "May 2021", "text": "Mathematics analysis and approaches paper 1 TZ1 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz1-hl-0e44327322d26ae4"},
        {"session": "May 2021", "text": "Mathematics analysis and approaches paper 1 TZ1 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz1-hl-markscheme-014e7edb8c5247cf"},
        {"session": "May 2021", "text": "Mathematics analysis and approaches paper 1 TZ2 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz2-hl-bd47693a3b822137"},
        {"session": "May 2021", "text": "Mathematics analysis and approaches paper 1 TZ2 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-1-tz2-hl-markscheme-3349fe39adbd9a4a"},
        {"session": "May 2021", "text": "Mathematics analysis and approaches paper 2 TZ1 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz1-hl-23cd812e2b4c8615"},
        {"session": "May 2021", "text": "Mathematics analysis and approaches paper 2 TZ1 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz1-hl-markscheme-cada991e5e035da8"},
        {"session": "May 2021", "text": "Mathematics analysis and approaches paper 2 TZ2 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz2-hl-81d507e921a3bb56"},
        {"session": "May 2021", "text": "Mathematics analysis and approaches paper 2 TZ2 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-2-tz2-hl-markscheme-51dbf435e41be799"},
        {"session": "May 2021", "text": "Mathematics analysis and approaches paper 3 TZ1 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-3-tz1-hl-0dc0586448fc4c8a"},
        {"session": "May 2021", "text": "Mathematics analysis and approaches paper 3 TZ1 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-3-tz1-hl-markscheme-69cc41f3306f9e0d"},
        {"session": "May 2021", "text": "Mathematics analysis and approaches paper 3 TZ2 HL", "href": "/documents/mathematics-analysis-and-approaches-paper-3-tz2-hl-99a50df64c736fd9"},
        {"session": "May 2021", "text": "Mathematics analysis and approaches paper 3 TZ2 HL markscheme", "href": "/documents/mathematics-analysis-and-approaches-paper-3-tz2-hl-markscheme-0bf9a23017a986ec"},
    ]
    items = pair_doc_rows("math-aa-hl", "Mathematics", rows, "HL")
    for ptype in ("1", "2", "3"):
        items.append({
            "id": f"math-aa-hl-specimen-2021-{ptype}",
            "syllabus": "current",
            "paperType": ptype,
            "session": "2021 Specimen",
            "year": 2021,
            "level": "HL",
            "zone": "",
            "title": "2021 Specimen Booklet (P1, P2, P3 + MS)",
            "paperUrl": spec_pdf,
            "paperDocUrl": spec_doc,
            "source": "ibdocs",
        })
    return {
        "slug": "math-aa-hl",
        "syllabusNote": "2021 syllabus · English HL papers and markschemes",
        "ibdocsCatalogUrl": f"{IBDOCS}/past-papers-by-subject/mathematics-analysis-and-approaches",
        "paperTypes": [
            {"id": "1", "code": "P1", "label": "Paper 1", "subtitle": "Non-calculator", "durationMin": 120},
            {"id": "2", "code": "P2", "label": "Paper 2", "subtitle": "GDC required", "durationMin": 120},
            {"id": "3", "code": "P3", "label": "Paper 3", "subtitle": "HL investigation", "durationMin": 75},
            {"id": "topics", "code": "TOPICS", "label": "Topic Sets", "subtitle": "Local problem sets & notes", "durationMin": 60, "hideIfEmpty": True},
        ],
        "items": items,
    }


def build_math_ai() -> dict:
    # Harvest 2023-2026 from existing ib-math-ai-presenter/src/library.html + 2021-2022 from verified ibdocs
    lib_html = (REPO / "ib-math-ai-presenter" / "src" / "library.html").read_text(encoding="utf-8")
    rows = []
    for dm in re.finditer(r"<details><summary>([^<]+)</summary><ul>(.*?)</ul></details>", lib_html, re.S):
        session = dm.group(1).strip()
        for li in re.finditer(r"<li>(.*?)</li>", dm.group(2), re.S):
            links = re.findall(r'<a href="([^"]+)">([^<]+)</a>', li.group(1))
            if not links:
                continue
            p_href, p_label = links[0]
            # Parse "HL · Paper 1 · TZ1"
            parts = [x.strip() for x in p_label.split("·")]
            level = parts[0] if parts else "HL"
            pnum = re.search(r"Paper\s+(\d)", p_label, re.I)
            zone = next((x for x in parts if x.startswith("TZ")), "")
            if not pnum:
                continue
            if session == "May 2026":
                text = f"Math AI{level} Paper {pnum.group(1)} {zone}".strip()
                raw_sess = "More Papers M26"
            else:
                zpart = f" {zone}" if zone else ""
                text = f"Mathematics applications and interpretation paper {pnum.group(1)}{zpart} {level}"
                raw_sess = session
            rows.append({"session": raw_sess, "text": text, "href": p_href.replace(IBDOCS, "")})
            if len(links) > 1:
                m_href = links[1][0]
                rows.append({"session": raw_sess, "text": f"{text} markscheme", "href": m_href.replace(IBDOCS, "")})

    # Add verified 2021-2022 rows
    rows.extend([
        {"session": "November 2022", "text": "Mathematics applications and interpretation paper 1 HL", "href": "/documents/mathematics-applications-and-interpretation-paper-1-hl-eb8634c789bd2cce"},
        {"session": "November 2022", "text": "Mathematics applications and interpretation paper 1 HL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-1-hl-markscheme-6a1978033f3ec0f1"},
        {"session": "November 2022", "text": "Mathematics applications and interpretation paper 1 SL", "href": "/documents/mathematics-applications-and-interpretation-paper-1-sl-ac81510f7e8647a9"},
        {"session": "November 2022", "text": "Mathematics applications and interpretation paper 1 SL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-1-sl-markscheme-f585733bacd03b7c"},
        {"session": "November 2022", "text": "Mathematics applications and interpretation paper 2 HL", "href": "/documents/mathematics-applications-and-interpretation-paper-2-hl-51074f239a5a0aa3"},
        {"session": "November 2022", "text": "Mathematics applications and interpretation paper 2 HL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-2-hl-markscheme-314361941a58e106"},
        {"session": "November 2022", "text": "Mathematics applications and interpretation paper 2 SL", "href": "/documents/mathematics-applications-and-interpretation-paper-2-sl-c1696e53fd108bac"},
        {"session": "November 2022", "text": "Mathematics applications and interpretation paper 2 SL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-2-sl-markscheme-b32871803684eab7"},
        {"session": "November 2022", "text": "Mathematics applications and interpretation paper 3 HL", "href": "/documents/mathematics-applications-and-interpretation-paper-3-hl-31a66eae16b11e3c"},
        {"session": "November 2022", "text": "Mathematics applications and interpretation paper 3 HL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-3-hl-markscheme-69d2fb3cbd3ddfc7"},
        {"session": "May 2022", "text": "Mathematics applications and interpretation paper 1 TZ1 HL", "href": "/documents/mathematics-applications-and-interpretation-paper-1-tz1-hl-b87790231e606e47"},
        {"session": "May 2022", "text": "Mathematics applications and interpretation paper 1 TZ1 HL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-1-tz1-hl-markscheme-adcf2eae5cd0afda"},
        {"session": "May 2022", "text": "Mathematics applications and interpretation paper 1 TZ1 SL", "href": "/documents/mathematics-applications-and-interpretation-paper-1-tz1-sl-287e87c9e15b90a0"},
        {"session": "May 2022", "text": "Mathematics applications and interpretation paper 1 TZ1 SL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-1-tz1-sl-markscheme-60086159ba8434ab"},
        {"session": "May 2022", "text": "Mathematics applications and interpretation paper 1 TZ2 HL", "href": "/documents/mathematics-applications-and-interpretation-paper-1-tz2-hl-61b548f2dbf89c74"},
        {"session": "May 2022", "text": "Mathematics applications and interpretation paper 1 TZ2 HL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-1-tz2-hl-markscheme-23f45840f694c51f"},
        {"session": "May 2022", "text": "Mathematics applications and interpretation paper 1 TZ2 SL", "href": "/documents/mathematics-applications-and-interpretation-paper-1-tz2-sl-be131bd418219f3b"},
        {"session": "May 2022", "text": "Mathematics applications and interpretation paper 1 TZ2 SL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-1-tz2-sl-markscheme-33b87ffe1f76771e"},
        {"session": "May 2022", "text": "Mathematics applications and interpretation paper 2 TZ1 HL", "href": "/documents/mathematics-applications-and-interpretation-paper-2-tz1-hl-f85f2757bc752122"},
        {"session": "May 2022", "text": "Mathematics applications and interpretation paper 2 TZ1 HL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-2-tz1-hl-markscheme-7b062512cb427865"},
        {"session": "May 2022", "text": "Mathematics applications and interpretation paper 2 TZ1 SL", "href": "/documents/mathematics-applications-and-interpretation-paper-2-tz1-sl-6ba36e1d038bc7fd"},
        {"session": "May 2022", "text": "Mathematics applications and interpretation paper 2 TZ1 SL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-2-tz1-sl-markscheme-307471f2592ed170"},
        {"session": "May 2022", "text": "Mathematics applications and interpretation paper 2 TZ2 HL", "href": "/documents/mathematics-applications-and-interpretation-paper-2-tz2-hl-1e7c795732c9ac31"},
        {"session": "May 2022", "text": "Mathematics applications and interpretation paper 2 TZ2 HL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-2-tz2-hl-markscheme-99656fbf4d6c1e44"},
        {"session": "May 2022", "text": "Mathematics applications and interpretation paper 2 TZ2 SL", "href": "/documents/mathematics-applications-and-interpretation-paper-2-tz2-sl-3cb13e4434d228a6"},
        {"session": "May 2022", "text": "Mathematics applications and interpretation paper 2 TZ2 SL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-2-tz2-sl-markscheme-94bc153094266f69"},
        {"session": "May 2022", "text": "Mathematics applications and interpretation paper 3 TZ1 HL", "href": "/documents/mathematics-applications-and-interpretation-paper-3-tz1-hl-16e1d995e06b2e2d"},
        {"session": "May 2022", "text": "Mathematics applications and interpretation paper 3 TZ1 HL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-3-tz1-hl-markscheme-77c1a495614db8e0"},
        {"session": "May 2022", "text": "Mathematics applications and interpretation paper 3 TZ2 HL", "href": "/documents/mathematics-applications-and-interpretation-paper-3-tz2-hl-d67f6ab3707805ce"},
        {"session": "May 2022", "text": "Mathematics applications and interpretation paper 3 TZ2 HL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-3-tz2-hl-markscheme-2662c342ef3813f1"},
        {"session": "November 2021", "text": "Mathematics applications and interpretation paper 1 HL", "href": "/documents/mathematics-applications-and-interpretation-paper-1-hl-5f83c69326ddaee6"},
        {"session": "November 2021", "text": "Mathematics applications and interpretation paper 1 HL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-1-hl-markscheme-4f028f935f20fca9"},
        {"session": "November 2021", "text": "Mathematics applications and interpretation paper 1 SL", "href": "/documents/mathematics-applications-and-interpretation-paper-1-sl-97d501a13cd83a71"},
        {"session": "November 2021", "text": "Mathematics applications and interpretation paper 1 SL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-1-sl-markscheme-106a7fd639db8884"},
        {"session": "November 2021", "text": "Mathematics applications and interpretation paper 2 HL", "href": "/documents/mathematics-applications-and-interpretation-paper-2-hl-69ceb7d702d1afdb"},
        {"session": "November 2021", "text": "Mathematics applications and interpretation paper 2 HL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-2-hl-markscheme-ec3ddb195a0bc97e"},
        {"session": "November 2021", "text": "Mathematics applications and interpretation paper 2 SL", "href": "/documents/mathematics-applications-and-interpretation-paper-2-sl-0d70e4f5c6a8ad14"},
        {"session": "November 2021", "text": "Mathematics applications and interpretation paper 2 SL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-2-sl-markscheme-3c8edd2a2eeab67f"},
        {"session": "November 2021", "text": "Mathematics applications and interpretation paper 3 HL", "href": "/documents/mathematics-applications-and-interpretation-paper-3-hl-309130225dc1bc94"},
        {"session": "November 2021", "text": "Mathematics applications and interpretation paper 3 HL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-3-hl-markscheme-39c520252dfd60ff"},
        {"session": "May 2021", "text": "Mathematics applications and interpretation paper 1 TZ1 HL", "href": "/documents/mathematics-applications-and-interpretation-paper-1-tz1-hl-fc6011a435ff8455"},
        {"session": "May 2021", "text": "Mathematics applications and interpretation paper 1 TZ1 HL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-1-tz1-hl-markscheme-8709d6aa284986e8"},
        {"session": "May 2021", "text": "Mathematics applications and interpretation paper 1 TZ1 SL", "href": "/documents/mathematics-applications-and-interpretation-paper-1-tz1-sl-416cc669bbc44d8a"},
        {"session": "May 2021", "text": "Mathematics applications and interpretation paper 1 TZ1 SL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-1-tz1-sl-markscheme-8a64f8b7d949a90d"},
        {"session": "May 2021", "text": "Mathematics applications and interpretation paper 1 TZ2 HL", "href": "/documents/mathematics-applications-and-interpretation-paper-1-tz2-hl-ab836de1dceaa396"},
        {"session": "May 2021", "text": "Mathematics applications and interpretation paper 1 TZ2 HL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-1-tz2-hl-markscheme-94aee76fd5d4bdd9"},
        {"session": "May 2021", "text": "Mathematics applications and interpretation paper 1 TZ2 SL", "href": "/documents/mathematics-applications-and-interpretation-paper-1-tz2-sl-7cbba07de13c81c1"},
        {"session": "May 2021", "text": "Mathematics applications and interpretation paper 1 TZ2 SL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-1-tz2-sl-markscheme-f7086ae4a9167dd4"},
        {"session": "May 2021", "text": "Mathematics applications and interpretation paper 2 TZ1 HL", "href": "/documents/mathematics-applications-and-interpretation-paper-2-tz1-hl-04f0f3f70b238024"},
        {"session": "May 2021", "text": "Mathematics applications and interpretation paper 2 TZ1 HL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-2-tz1-hl-markscheme-7fb6d2cc62bbc40f"},
        {"session": "May 2021", "text": "Mathematics applications and interpretation paper 2 TZ1 SL", "href": "/documents/mathematics-applications-and-interpretation-paper-2-tz1-sl-c55537f8965dc20b"},
        {"session": "May 2021", "text": "Mathematics applications and interpretation paper 2 TZ1 SL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-2-tz1-sl-markscheme-fdeff5996206336e"},
        {"session": "May 2021", "text": "Mathematics applications and interpretation paper 2 TZ2 HL", "href": "/documents/mathematics-applications-and-interpretation-paper-2-tz2-hl-5d6e2ac30bd02e77"},
        {"session": "May 2021", "text": "Mathematics applications and interpretation paper 2 TZ2 HL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-2-tz2-hl-markscheme-ce190711270eed8a"},
        {"session": "May 2021", "text": "Mathematics applications and interpretation paper 2 TZ2 SL", "href": "/documents/mathematics-applications-and-interpretation-paper-2-tz2-sl-0c4a2f758446bab0"},
        {"session": "May 2021", "text": "Mathematics applications and interpretation paper 2 TZ2 SL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-2-tz2-sl-markscheme-0d85a6f7724f097b"},
        {"session": "May 2021", "text": "Mathematics applications and interpretation paper 3 TZ1 HL", "href": "/documents/mathematics-applications-and-interpretation-paper-3-tz1-hl-69663abe305cc72f"},
        {"session": "May 2021", "text": "Mathematics applications and interpretation paper 3 TZ1 HL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-3-tz1-hl-markscheme-9b837ed9e8195542"},
        {"session": "May 2021", "text": "Mathematics applications and interpretation paper 3 TZ2 HL", "href": "/documents/mathematics-applications-and-interpretation-paper-3-tz2-hl-3d3b78a8a57913fc"},
        {"session": "May 2021", "text": "Mathematics applications and interpretation paper 3 TZ2 HL markscheme", "href": "/documents/mathematics-applications-and-interpretation-paper-3-tz2-hl-markscheme-75712bc0a01e6a87"},
    ])

    items = pair_doc_rows("math-ai", "Mathematics", rows, "HL")
    spec_pdf = f"{IBDOCS}/p/IB%20SPECIMEN%20PAPERS/Group%205%20-%20Mathematics/Applications%20and%20Interpretations/Specimen%20Papers%202021%20-%20English.pdf"
    for level, ptype, p_page, m_page in [
        ("HL", "1", 3, 27),
        ("HL", "2", 43, 51),
        ("HL", "3", 65, 73),
        ("SL", "1", 83, 103),
        ("SL", "2", 117, 127),
    ]:
        items.append({
            "id": f"math-ai-specimen-2021-{level.lower()}-{ptype}",
            "syllabus": "current",
            "paperType": ptype,
            "session": "2021 Specimen",
            "year": 2021,
            "level": level,
            "zone": "",
            "title": f"Paper {ptype} · {level} Specimen",
            "paperUrl": f"{spec_pdf}#page={p_page}",
            "markschemeUrl": f"{spec_pdf}#page={m_page}",
            "paperPage": p_page,
            "msPage": m_page,
            "source": "ibdocs",
        })

    return {
        "slug": "math-ai",
        "syllabusNote": "2021 syllabus · English HL & SL papers and markschemes",
        "ibdocsCatalogUrl": f"{IBDOCS}/past-papers-by-subject/mathematics-applications-and-interpretation",
        "paperTypes": [
            {"id": "1", "code": "P1", "label": "Paper 1", "subtitle": "Short response · GDC", "durationMin": 120},
            {"id": "2", "code": "P2", "label": "Paper 2", "subtitle": "Extended response · GDC", "durationMin": 120},
            {"id": "3", "code": "P3", "label": "Paper 3", "subtitle": "HL investigation", "durationMin": 75},
        ],
        "items": items,
    }


def build_computer_science() -> dict:
    spec_pdf = f"{IBDOCS}/p/IB%20SPECIMEN%20PAPERS/Group%204%20-%20Sciences/Computer%20Science/Specimen%20Papers%202027%20-%20English.pdf"
    items = [
        {
            "id": "cs-specimen-2027-hl-1",
            "syllabus": "current",
            "paperType": "1",
            "session": "2027 Specimen",
            "year": 2027,
            "level": "HL",
            "zone": "",
            "title": "Paper 1 · HL Specimen",
            "paperUrl": f"{spec_pdf}#page=3",
            "markschemeUrl": f"{spec_pdf}#page=19",
            "paperPage": 3,
            "msPage": 19,
            "source": "ibdocs",
        },
        {
            "id": "cs-specimen-2027-sl-1",
            "syllabus": "current",
            "paperType": "1",
            "session": "2027 Specimen",
            "year": 2027,
            "level": "SL",
            "zone": "",
            "title": "Paper 1 · SL Specimen",
            "paperUrl": f"{spec_pdf}#page=85",
            "markschemeUrl": f"{spec_pdf}#page=97",
            "paperPage": 85,
            "msPage": 97,
            "source": "ibdocs",
        },
        {
            "id": "cs-specimen-2027-hl-2",
            "syllabus": "current",
            "paperType": "2",
            "session": "2027 Specimen",
            "year": 2027,
            "level": "HL",
            "zone": "",
            "title": "Paper 2 · HL Specimen (Java / Python)",
            "paperUrl": f"{spec_pdf}#page=37",
            "markschemeUrl": f"{spec_pdf}#page=63",
            "paperPage": 37,
            "msPage": 63,
            "source": "ibdocs",
        },
        {
            "id": "cs-specimen-2027-sl-2",
            "syllabus": "current",
            "paperType": "2",
            "session": "2027 Specimen",
            "year": 2027,
            "level": "SL",
            "zone": "",
            "title": "Paper 2 · SL Specimen (Java / Python)",
            "paperUrl": f"{spec_pdf}#page=111",
            "markschemeUrl": f"{spec_pdf}#page=133",
            "paperPage": 111,
            "msPage": 133,
            "source": "ibdocs",
        },
        {
            "id": "cs-specimen-2027-case-study",
            "syllabus": "current",
            "paperType": "case-study",
            "session": "2027 Specimen",
            "year": 2027,
            "level": "HL & SL",
            "zone": "",
            "title": "Paper 1 Pre-seen Case Study",
            "paperUrl": f"{spec_pdf}#page=151",
            "paperPage": 151,
            "source": "ibdocs",
        },
    ]

    return {
        "slug": "computer-science",
        "syllabusNote": "2027 syllabus specimen · First assessment May 2027",
        "ibdocsCatalogUrl": f"{IBDOCS}/past-papers-by-subject/computer-science",
        "paperTypes": [
            {"id": "1", "code": "P1", "label": "Paper 1", "subtitle": "Concepts & case study", "durationMin": 120},
            {"id": "2", "code": "P2", "label": "Paper 2", "subtitle": "Java & Python options", "durationMin": 120},
            {"id": "case-study", "code": "CASE", "label": "Case Study", "subtitle": "Pre-seen Paper 1 booklet", "durationMin": 60},
        ],
        "items": items,
    }


def build_english() -> dict:
    spec_doc = f"{IBDOCS}/documents/specimen-papers-2021-english-96cebde40e65e983"
    rows = [
        {"session": "More Papers M26", "text": "English A L&L Paper 1 TZC", "href": "/documents/english-a-l-and-l-paper-1-tzc-fc970531c89b8bf8"},
        {"session": "November 2025", "text": "English A Language and literature paper 1 TZ1 HL", "href": "/documents/english-a-language-and-literature-paper-1-tz1-hl-68079af9a64c9a45"},
        {"session": "November 2025", "text": "English A Language and literature paper 1 TZ1 HLSL markscheme", "href": "/documents/english-a-language-and-literature-paper-1-tz1-hlsl-markscheme-50225ca7be652609"},
        {"session": "November 2025", "text": "English A Language and literature paper 1 TZ1 SL", "href": "/documents/english-a-language-and-literature-paper-1-tz1-sl-9d6d1c8bc21e545a"},
        {"session": "November 2025", "text": "English A Language and literature paper 1 TZ3 HL", "href": "/documents/english-a-language-and-literature-paper-1-tz3-hl-76508b81004ae4f3"},
        {"session": "November 2025", "text": "English A Language and literature paper 1 TZ3 HLSL markscheme", "href": "/documents/english-a-language-and-literature-paper-1-tz3-hlsl-markscheme-7702e00ac083064b"},
        {"session": "November 2025", "text": "English A Language and literature paper 1 TZ3 SL", "href": "/documents/english-a-language-and-literature-paper-1-tz3-sl-4f7ef323761c149c"},
        {"session": "November 2025", "text": "English A Language and literature paper 2 TZ1 HLSL", "href": "/documents/english-a-language-and-literature-paper-2-tz1-hlsl-270d3f3c00bc37fd"},
        {"session": "November 2025", "text": "English A Language and literature paper 2 TZ3 HLSL", "href": "/documents/english-a-language-and-literature-paper-2-tz3-hlsl-5df593bbf760fef3"},
        {"session": "May 2025", "text": "English A Language and literature paper 1 TZ1 HL", "href": "/documents/english-a-language-and-literature-paper-1-tz1-hl-e0d1276291c26f10"},
        {"session": "May 2025", "text": "English A Language and literature paper 1 TZ1 HLSL markscheme", "href": "/documents/english-a-language-and-literature-paper-1-tz1-hlsl-markscheme-b2cd161aff96f0be"},
        {"session": "May 2025", "text": "English A Language and literature paper 1 TZ1 SL", "href": "/documents/english-a-language-and-literature-paper-1-tz1-sl-da838d717196b157"},
        {"session": "May 2025", "text": "English A Language and literature paper 1 TZ2 HL", "href": "/documents/english-a-language-and-literature-paper-1-tz2-hl-127cdeeec163cfc3"},
        {"session": "May 2025", "text": "English A Language and literature paper 1 TZ2 HLSL markscheme", "href": "/documents/english-a-language-and-literature-paper-1-tz2-hlsl-markscheme-e5a995fc902ed9bb"},
        {"session": "May 2025", "text": "English A Language and literature paper 1 TZ2 SL", "href": "/documents/english-a-language-and-literature-paper-1-tz2-sl-d3fbd3a1d4afedcc"},
        {"session": "May 2025", "text": "English A Language and literature paper 1 TZ3 HL", "href": "/documents/english-a-language-and-literature-paper-1-tz3-hl-52e96208ec533716"},
        {"session": "May 2025", "text": "English A Language and literature paper 1 TZ3 HLSL markscheme", "href": "/documents/english-a-language-and-literature-paper-1-tz3-hlsl-markscheme-deaf16b33e4e9f98"},
        {"session": "May 2025", "text": "English A Language and literature paper 1 TZ3 SL", "href": "/documents/english-a-language-and-literature-paper-1-tz3-sl-242194a4f0a51541"},
        {"session": "May 2025", "text": "English A Language and literature paper 2 TZ1 HLSL", "href": "/documents/english-a-language-and-literature-paper-2-tz1-hlsl-a80387255b4d8eb8"},
        {"session": "May 2025", "text": "English A Language and literature paper 2 TZ2 HLSL", "href": "/documents/english-a-language-and-literature-paper-2-tz2-hlsl-9511e00426d46de3"},
        {"session": "May 2025", "text": "English A Language and literature paper 2 TZ3 HLSL", "href": "/documents/english-a-language-and-literature-paper-2-tz3-hlsl-5887b813335e221e"},
        {"session": "November 2024", "text": "English A Language and literature paper 1 TZ1 HL", "href": "/documents/english-a-language-and-literature-paper-1-tz1-hl-10aa53504cf146b6"},
        {"session": "November 2024", "text": "English A Language and literature paper 1 TZ1 HLSL markscheme", "href": "/documents/english-a-language-and-literature-paper-1-tz1-hlsl-markscheme-01d52b3127c8a6f8"},
        {"session": "November 2024", "text": "English A Language and literature paper 1 TZ1 SL", "href": "/documents/english-a-language-and-literature-paper-1-tz1-sl-8b5c85f139401ce1"},
        {"session": "November 2024", "text": "English A Language and literature paper 1 TZ2 HL", "href": "/documents/english-a-language-and-literature-paper-1-tz2-hl-6241fb3dc3c5e5f5"},
        {"session": "November 2024", "text": "English A Language and literature paper 1 TZ2 HLSL markscheme", "href": "/documents/english-a-language-and-literature-paper-1-tz2-hlsl-markscheme-1c746ed5845ed7d9"},
        {"session": "November 2024", "text": "English A Language and literature paper 1 TZ2 SL", "href": "/documents/english-a-language-and-literature-paper-1-tz2-sl-a692abd82bc93daa"},
        {"session": "November 2024", "text": "English A Language and literature paper 2 TZ1 HLSL", "href": "/documents/english-a-language-and-literature-paper-2-tz1-hlsl-72b7e086afdd7778"},
        {"session": "November 2024", "text": "English A Language and literature paper 2 TZ2 HLSL", "href": "/documents/english-a-language-and-literature-paper-2-tz2-hlsl-7f9c4299c475a1a3"},
        {"session": "May 2024", "text": "English A Language and literature paper 1 TZ1 HL", "href": "/documents/english-a-language-and-literature-paper-1-tz1-hl-96ebceafe734eaaf"},
        {"session": "May 2024", "text": "English A Language and literature paper 1 TZ1 HLSL markscheme", "href": "/documents/english-a-language-and-literature-paper-1-tz1-hlsl-markscheme-2571c8386c794bbf"},
        {"session": "May 2024", "text": "English A Language and literature paper 1 TZ1 SL", "href": "/documents/english-a-language-and-literature-paper-1-tz1-sl-3a8eebceab0d7fb8"},
        {"session": "May 2024", "text": "English A Language and literature paper 1 TZ2 HL", "href": "/documents/english-a-language-and-literature-paper-1-tz2-hl-6ac10c9a5c51377c"},
        {"session": "May 2024", "text": "English A Language and literature paper 1 TZ2 HLSL markscheme", "href": "/documents/english-a-language-and-literature-paper-1-tz2-hlsl-markscheme-7042b4bffa77e5d2"},
        {"session": "May 2024", "text": "English A Language and literature paper 1 TZ2 SL", "href": "/documents/english-a-language-and-literature-paper-1-tz2-sl-8ee9a92301600353"},
        {"session": "May 2024", "text": "English A Language and literature paper 2 TZ1 HLSL", "href": "/documents/english-a-language-and-literature-paper-2-tz1-hlsl-33fd7781a395cd71"},
        {"session": "May 2024", "text": "English A Language and literature paper 2 TZ2 HLSL", "href": "/documents/english-a-language-and-literature-paper-2-tz2-hlsl-7fabc5c9c78eb212"},
        {"session": "November 2023", "text": "English A Language and literature paper 1 TZ1 HL", "href": "/documents/english-a-language-and-literature-paper-1-tz1-hl-a71ce616ce4542ae"},
        {"session": "November 2023", "text": "English A Language and literature paper 1 TZ1 HLSL markscheme", "href": "/documents/english-a-language-and-literature-paper-1-tz1-hlsl-markscheme-1d578df429af22a0"},
        {"session": "November 2023", "text": "English A Language and literature paper 1 TZ1 SL", "href": "/documents/english-a-language-and-literature-paper-1-tz1-sl-6b7f025ec5f33989"},
        {"session": "November 2023", "text": "English A Language and literature paper 1 TZ2 HL", "href": "/documents/english-a-language-and-literature-paper-1-tz2-hl-ab445ce2656da08d"},
        {"session": "November 2023", "text": "English A Language and literature paper 1 TZ2 HLSL markscheme", "href": "/documents/english-a-language-and-literature-paper-1-tz2-hlsl-markscheme-2ea3aa0b207fc681"},
        {"session": "November 2023", "text": "English A Language and literature paper 1 TZ2 SL", "href": "/documents/english-a-language-and-literature-paper-1-tz2-sl-7fb762e4cd1e09d2"},
        {"session": "November 2023", "text": "English A Language and literature paper 2 TZ1 HLSL", "href": "/documents/english-a-language-and-literature-paper-2-tz1-hlsl-fecea52232418380"},
        {"session": "November 2023", "text": "English A Language and literature paper 2 TZ2 HLSL", "href": "/documents/english-a-language-and-literature-paper-2-tz2-hlsl-3f491e5649a13feb"},
        {"session": "May 2023", "text": "English A Language and literature paper 1 TZ1 HL", "href": "/documents/english-a-language-and-literature-paper-1-tz1-hl-d720d9e6aa3e40e1"},
        {"session": "May 2023", "text": "English A Language and literature paper 1 TZ1 HLSL markscheme", "href": "/documents/english-a-language-and-literature-paper-1-tz1-hlsl-markscheme-bd23d0f8189a776d"},
        {"session": "May 2023", "text": "English A Language and literature paper 1 TZ1 SL", "href": "/documents/english-a-language-and-literature-paper-1-tz1-sl-5c6ea745bdef6ab6"},
        {"session": "May 2023", "text": "English A Language and literature paper 1 TZ2 HL", "href": "/documents/english-a-language-and-literature-paper-1-tz2-hl-b4c539a0881f5652"},
        {"session": "May 2023", "text": "English A Language and literature paper 1 TZ2 HLSL markscheme", "href": "/documents/english-a-language-and-literature-paper-1-tz2-hlsl-markscheme-c85716f2ccb9431c"},
        {"session": "May 2023", "text": "English A Language and literature paper 1 TZ2 SL", "href": "/documents/english-a-language-and-literature-paper-1-tz2-sl-e052339e206eed0d"},
        {"session": "May 2023", "text": "English A Language and literature paper 2 TZ1 HLSL", "href": "/documents/english-a-language-and-literature-paper-2-tz1-hlsl-e0742d57aeec77cb"},
        {"session": "May 2023", "text": "English A Language and literature paper 2 TZ2 HLSL", "href": "/documents/english-a-language-and-literature-paper-2-tz2-hlsl-138e2a9c43aca8e0"},
        {"session": "November 2022", "text": "English A Language and literature paper 1 HL", "href": "/documents/english-a-language-and-literature-paper-1-hl-1a3d32faeadb229c"},
        {"session": "November 2022", "text": "English A Language and literature paper 1 HLSL markscheme", "href": "/documents/english-a-language-and-literature-paper-1-hlsl-markscheme-04d35ca2fa784d32"},
        {"session": "November 2022", "text": "English A Language and literature paper 1 SL", "href": "/documents/english-a-language-and-literature-paper-1-sl-410ecb587509f2f3"},
        {"session": "May 2022", "text": "English A Language and literature paper 1 TZ1 HL", "href": "/documents/english-a-language-and-literature-paper-1-tz1-hl-49f072f15b574f9f"},
        {"session": "May 2022", "text": "English A Language and literature paper 1 TZ1 HLSL markscheme", "href": "/documents/english-a-language-and-literature-paper-1-tz1-hlsl-markscheme-d344fdafeee6f60f"},
        {"session": "May 2022", "text": "English A Language and literature paper 1 TZ1 SL", "href": "/documents/english-a-language-and-literature-paper-1-tz1-sl-80bd347765cccb48"},
        {"session": "May 2022", "text": "English A Language and literature paper 1 TZ2 HL", "href": "/documents/english-a-language-and-literature-paper-1-tz2-hl-67991583a6197aec"},
        {"session": "May 2022", "text": "English A Language and literature paper 1 TZ2 HLSL markscheme", "href": "/documents/english-a-language-and-literature-paper-1-tz2-hlsl-markscheme-d932f68fe4f72d22"},
        {"session": "May 2022", "text": "English A Language and literature paper 1 TZ2 SL", "href": "/documents/english-a-language-and-literature-paper-1-tz2-sl-a2b320d08fe880e3"},
        {"session": "November 2021", "text": "English A Language and literature paper 1 HL", "href": "/documents/english-a-language-and-literature-paper-1-hl-48b97be2c6517734"},
        {"session": "November 2021", "text": "English A Language and literature paper 1 HLSL markscheme", "href": "/documents/english-a-language-and-literature-paper-1-hlsl-markscheme-07e5abbdc2b4791a"},
        {"session": "November 2021", "text": "English A Language and literature paper 1 SL", "href": "/documents/english-a-language-and-literature-paper-1-sl-f8354ebf1796f2fb"},
        {"session": "May 2021", "text": "English A Language and literature paper 1 TZ1 HL", "href": "/documents/english-a-language-and-literature-paper-1-tz1-hl-e0bcb422edaa9bad"},
        {"session": "May 2021", "text": "English A Language and literature paper 1 TZ1 HLSL markscheme", "href": "/documents/english-a-language-and-literature-paper-1-tz1-hlsl-markscheme-66645f52a7ed4661"},
        {"session": "May 2021", "text": "English A Language and literature paper 1 TZ1 SL", "href": "/documents/english-a-language-and-literature-paper-1-tz1-sl-07f52916b365eff2"},
        {"session": "May 2021", "text": "English A Language and literature paper 1 TZ2 HL", "href": "/documents/english-a-language-and-literature-paper-1-tz2-hl-a05a45407db7734e"},
        {"session": "May 2021", "text": "English A Language and literature paper 1 TZ2 HLSL markscheme", "href": "/documents/english-a-language-and-literature-paper-1-tz2-hlsl-markscheme-a04b1d7bae9d0400"},
        {"session": "May 2021", "text": "English A Language and literature paper 1 TZ2 SL", "href": "/documents/english-a-language-and-literature-paper-1-tz2-sl-6155618872808e29"},
    ]
    items = pair_doc_rows("english", "Studies in language and literature", rows, "HLSL")
    for ptype in ("1", "2"):
        items.append({
            "id": f"english-specimen-2021-{ptype}",
            "syllabus": "current",
            "paperType": ptype,
            "session": "2021 Specimen",
            "year": 2021,
            "level": "HL & SL",
            "zone": "",
            "title": "2021 Specimen Booklet (Paper 1 & Paper 2)",
            "paperUrl": spec_doc,
            "paperDocUrl": spec_doc,
            "source": "ibdocs",
        })
    return {
        "slug": "english",
        "syllabusNote": "2021 syllabus · English A: Language and Literature papers",
        "ibdocsCatalogUrl": f"{IBDOCS}/past-papers-by-subject/english-a-language-and-literature",
        "paperTypes": [
            {"id": "1", "code": "P1", "label": "Paper 1", "subtitle": "Guided textual analysis", "durationMin": 135},
            {"id": "2", "code": "P2", "label": "Paper 2", "subtitle": "Comparative essay", "durationMin": 105},
        ],
        "items": items,
    }


def main() -> None:
    catalog = {
        "version": 1,
        "subjects": {
            "physics": build_physics(),
            "chemistry": build_chemistry(),
            "math-aa-hl": build_math_aa(),
            "math-ai": build_math_ai(),
            "computer-science": build_computer_science(),
            "english": build_english(),
        },
    }
    OUT.write_text(json.dumps(catalog, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    total = sum(len(s["items"]) for s in catalog["subjects"].values())
    print(f"Wrote {OUT} ({total} current-syllabus entries across {len(catalog['subjects'])} subjects)")
    for slug, s in catalog["subjects"].items():
        print(f"  {slug}: {len(s['items'])} items")


if __name__ == "__main__":
    main()
