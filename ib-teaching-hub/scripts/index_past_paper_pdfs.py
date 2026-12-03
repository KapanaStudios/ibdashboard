#!/usr/bin/env python3
"""Build the practice index from the PDF library. Requires pypdf only at build time."""

from collections import defaultdict
import json
from pathlib import Path
import re
from urllib.parse import quote

HUB = Path(__file__).resolve().parents[1]
LIBRARY = HUB / "past-papers" / "pdf-library"
FILES = LIBRARY / "files"
SOURCE = r"((?:May|November) 20\d\d), Paper (\d[A-Z]?), (TZ[ABC123]), Question (\d+)"
TOPIC_QUESTION = re.compile(r"(?m)^Problem (\d+)\.[ \t]+" + SOURCE + r"([^\n]*)")
TOPIC_SCHEME = re.compile(
    r"(?m)^Problem (\d+)(?:\.[ \t]+Mark scheme: | \()" + SOURCE + r"([^\n]*)"
)
INTERACTIVE_SOURCE = re.compile(
    r"Paper (\d[A-Z]?)\s+—\s+(May|Nov|November) (20\d\d) (TZ[ABC123]) \(Q(\d+)\)"
)


def pdf_url(file, page=None):
    url = "/past-papers/pdf-library/files/" + quote(file)
    return url if page is None else f"{url}#page={page}"


def existing_physics_questions():
    refs = set()
    for path in (HUB.parent / "ib-physics-presenter" / "past-papers").glob("*.json"):
        pack = json.loads(path.read_text(encoding="utf-8"))
        if pack.get("archived"):
            continue
        for question in pack.get("questions", []):
            match = INTERACTIVE_SOURCE.search(question.get("source", ""))
            if match and not question.get("archived"):
                paper, month, year, zone, number = match.groups()
                session = f"{'November' if month.startswith('Nov') else month} {year}"
                refs.add(("physics", session, paper, zone, int(number)))
    return refs


def build_index(documents):
    records = {}
    schemes = {}
    for file, pages in sorted(documents.items()):
        subject, category, group, name = file.split("/")
        if category != "exams":
            continue
        paper, zone, kind = Path(name).stem.split("-")
        exam = (subject, group, paper, zone)
        if kind == "markscheme":
            table_page = next(
                (page for page, text in enumerate(pages, 1)
                 if paper == "1A" and re.search(r"(?m)^1\.[ \t]+[A-D]\b", text)),
                None,
            )
            schemes[exam] = pdf_url(file, table_page)
            continue

        pattern = (r"(?m)^[ \t]*(\d{1,2})\.[ \t]*\[Maximum mark:[ \t]*(\d+)"
                   if subject == "math-aa" else r"(?m)^[ \t]*(\d{1,2})\.[ \t]+(?=\S)")
        expected = 1
        for page, text in enumerate(pages[2:], 3):
            for match in re.finditer(pattern, text):
                if int(match[1]) != expected:
                    continue
                key = (*exam, expected)
                records[key] = {
                    "topicCode": "Exams",
                    "topicTitle": "Exam papers",
                    "pdfUrl": pdf_url(file, page),
                    "totalMarks": int(match[2]) if subject == "math-aa" else (1 if paper == "1A" else 0),
                }
                expected += 1
                if paper == "1A" and expected > 40:
                    break
            if paper == "1A" and expected > 40:
                break

    topical = {}
    for file, pages in sorted(documents.items()):
        subject, category, theme, name = file.split("/")
        if category != "topics":
            continue
        title = name.removesuffix(" - problems.pdf")
        code, topic = re.match(r"((?:(?:AHL|SL) )?[A-Z0-9]+\.\d+) (.+)", title).groups()
        answers = {}
        for page, text in enumerate(pages, 1):
            for match in TOPIC_SCHEME.finditer(text):
                if not re.search(r"no mark\s*scheme", match[6], re.I):
                    answers[match[1]] = pdf_url(file, page)
        for page, text in enumerate(pages, 1):
            for match in TOPIC_QUESTION.finditer(text):
                local_number, session, paper, zone, number, tail = match.groups()
                key = (subject, session, paper, zone, int(number))
                marks = re.search(r"\[(\d+) marks?\b", tail)
                previous = topical.get(key)
                candidate = {
                    "topicCode": code,
                    "topicTitle": topic,
                    "theme": theme,
                    "pdfUrl": pdf_url(file, page),
                    "totalMarks": int(marks[1]) if marks else records.get(key, {}).get("totalMarks", 0),
                }
                if local_number in answers:
                    candidate["markschemeUrl"] = answers[local_number]
                if previous is None or ("markschemeUrl" not in previous and "markschemeUrl" in candidate):
                    topical[key] = candidate

    records.update(topical)
    existing = existing_physics_questions()
    packs = defaultdict(dict)
    for (subject, session, paper, zone, number), record in sorted(records.items()):
        if (subject, session, paper, zone, number) in existing:
            continue
        question = dict(record)
        code, title = question.pop("topicCode"), question.pop("topicTitle")
        pack = packs[subject].setdefault(code, {
            "topicCode": code, "topicTitle": title, "theme": question.pop("theme", ""), "questions": [],
        })
        scheme = schemes.get((subject, session, paper, zone))
        if scheme:
            question.setdefault("markschemeUrl", scheme)
        session_id = session.lower().replace(" ", "-")
        question.update({
            "id": f"pdf-{subject}-{session_id}-{paper.lower()}-{zone.lower()}-q{number}",
            "label": f"Paper {paper} · {zone} · Question {number}",
            "source": session + (" (unverified source)" if session == "May 2026" else ""),
            "paper": paper,
            "questionType": "mcq" if paper == "1A" else "structured",
            "difficulty": "unrated",
        })
        if paper == "1A":
            question["totalMarks"] = 1
        pack["questions"].append(question)
    return {
        "math-aa-hl" if subject == "math-aa" else subject: list(topics.values())
        for subject, topics in packs.items()
    }


def main():
    import logging
    from pypdf import PdfReader

    logging.getLogger("pypdf").setLevel(logging.ERROR)
    documents = {
        file.relative_to(FILES).as_posix(): [page.extract_text() or "" for page in PdfReader(file).pages]
        for file in sorted(FILES.rglob("*.pdf"))
    }
    index = build_index(documents)
    (LIBRARY / "question-index.json").write_text(
        json.dumps(index, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    for subject, packs in index.items():
        print(f"{subject}: {sum(len(pack['questions']) for pack in packs)} PDF questions")


if __name__ == "__main__":
    main()
