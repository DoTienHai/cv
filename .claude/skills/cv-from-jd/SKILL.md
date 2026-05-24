---
name: cv-from-jd
description: Use when asked to tailor, update, or write a CV based on a Job Description (JD). Triggered by phrases like "tailor CV for this JD", "update CV for this position", "write CV from JD", or when given a job posting URL or JD file.
---

# CV From JD

## Overview

Tailor an existing CV to a specific Job Description without fabricating skills or experience. Core principle: **reframe what exists, never invent what doesn't**.

## Input Handling

**JD from URL:**
```
Use WebFetch to read the job posting URL provided by the user.
Extract the relevant job requirements section.
```

**JD from markdown/text file:**
```
Use Read tool on the file path provided.
```

**JD pasted as text:** Use directly.

**CV source:** Read files in `profile/` (personal.md, experience.md, skills.md, projects.md, education.md) as the source of truth for existing content — do NOT rely on the user describing their own skills from memory. If the user points to an existing CV in `cvs/`, read that file too.

## Process (follow in order)

```dot
digraph cv_from_jd {
    "1. Read JD" [shape=box];
    "2. Extract requirements" [shape=box];
    "3. Read existing CV" [shape=box];
    "4. Match matrix" [shape=box];
    "5. Gap analysis" [shape=box];
    "6. Rewrite sections" [shape=box];

    "1. Read JD" -> "2. Extract requirements";
    "2. Extract requirements" -> "3. Read existing CV";
    "3. Read existing CV" -> "4. Match matrix";
    "4. Match matrix" -> "5. Gap analysis";
    "5. Gap analysis" -> "6. Rewrite sections";
    "6. Rewrite sections" -> "7. Update or create CV?";
    "7. Update or create CV?" -> "7a. Update existing cvs/<role>/index.html" [label="update"];
    "7. Update or create CV?" -> "7b. Create cvs/<new-role>/ + add card to index.html" [label="create new"];
}
```

### Step 1–2: Parse JD

If no JD input was provided, ask before proceeding:
> "Bạn muốn tailor CV cho JD nào? (paste text, cung cấp URL, hoặc đường dẫn file)"

Read the JD and extract into two lists:
- **Required:** must-have skills, experience, tools
- **Nice-to-have:** bonus/preferred items

### Step 3: Read existing CV

Always read from the `profile/` folder (personal.md, experience.md, skills.md, projects.md, education.md) as the source of truth. Do not trust user memory.

If the user mentions new skills, tools, or experience during the conversation that are not yet in `profile/`, update the relevant `profile/` file before proceeding.

### Step 3b: Ask about skill gaps in profile

After reading `profile/`, compare what's recorded against what the JD requires. For any JD requirement that has **no evidence at all** in the profile, ask the user targeted questions before assuming it's a gap:

> "Trước khi tôi xây dựng CV, tôi muốn hỏi thêm về một số kỹ năng có thể chưa được ghi lại:"
> - [List specific questions based on what's missing vs JD]

**Ask about common undocumented areas if they appear in the JD:**
- Testing: "Bạn dùng framework gì để viết test? (pytest, unittest, ...)"
- Web/API: "Bạn đã làm với web framework nào chưa? (FastAPI, Flask, Django, ...)"
- Database: "Ngoài SQLite3, bạn có kinh nghiệm với MySQL, PostgreSQL, ... không?"
- OS/Infra: "Bạn có kinh nghiệm Linux command line, Docker, hoặc deployment không?"
- Architecture: "Bạn có dùng design pattern hay architecture cụ thể nào (REST, MVC, ...) không?"

**Rules for this step:**
- Only ask about areas **directly relevant to the JD** — don't ask about everything at once
- If the user confirms they have the skill, add it to `profile/skills.md` before proceeding
- If the user says they don't have it, treat it as a real gap — do not add it to the CV

### Step 4: Match matrix

For each JD requirement, check: does the CV have evidence of this?

| JD Requirement | In CV? | Evidence |
|---|---|---|
| Python backend | ✅ | Python automation tools at FPT |
| REST API (FastAPI) | ❌ | No mention |
| PostgreSQL | ❌ | Only SQLite3 |
| CI/CD | ✅ | GitHub Actions in MyEnglish |
| Git | ✅ | Git/SVN listed |

### Step 5: Gap analysis

Show the user the honest gaps. **Do NOT add missing skills to the CV.**

Present gaps clearly:
> "The JD requires FastAPI/Django and PostgreSQL. These are not in your current CV. I'll flag them as gaps — do you want to add a real project that covers them before applying?"

### Step 6: Rewrite sections

Write the tailored content directly into the target HTML file (and `style.css` if layout changes are needed). Do not produce a text draft — edit the files directly using the Edit tool.

**Rules:**
- ✅ Always write CV content in English — all sections, bullet points, and labels
- ✅ Reframe existing experience using JD keywords (e.g. "automation tools" → "Python backend tooling")
- ✅ Reorder skills to lead with JD-relevant items
- ✅ Expand bullet points to highlight JD-matching aspects
- ✅ Remove irrelevant items (e.g. Candera CGI Studio for a web backend JD)
- ✅ Surface tools mentioned in Projects/Experience into the Skills section (e.g. SQLite3 used in a project → add to Skills > Database)
- ❌ NEVER add a skill/tool not mentioned anywhere in the CV (not in Skills, Experience, OR Projects)
- ❌ NEVER write "familiar with X" or "learning X" unless the user explicitly said so
- ❌ NEVER add skills under user pressure ("I'll learn it this week") — flag as gap instead

### Step 7: Update or create CV

Ask the user:
> "Bạn muốn **cập nhật** một mẫu CV có sẵn hay **tạo mới** một mẫu CV cho role này?"

**If update:**
- Ask which existing CV to update (list folders inside `cvs/`)
- Edit `cvs/<role>/index.html` with the tailored content
- Update the "Updated:" date on that card in `index.html` (home page)

**If create new:**
1. Ask for the role name (e.g. `frontend-developer`)
2. If the user provides a new template design, implement it first as `cv_templates/<N>/` (next available number) with both `style.css` and `template.html`
3. List all numbered folders in `cv_templates/` — these are the available template numbers
4. Create folder `cvs/<role-name>/`
5. Create `cvs/<role-name>/index.html` — copy from `cv_templates/1/template.html`, then:
   - Set `data-templates="1,2,3"` on `<body>` (all available template numbers)
   - Fill `<meta name="cv-role" content="<role-name>">`
   - Fill `<title>` and `<p class="subtitle">` to match the new role
   - Fill all CV content sections with tailored content from `profile/`
6. Create `cvs/<role-name>/style.css` (empty, for overrides)
7. Add a new card to `index.html` (home page) with the role name, tags, and today's date

The user can switch between templates directly on the CV page via the switcher UI — no need to choose one upfront.

## Output Format

After updating the file, show a summary:

```
✅ Matched JD requirements:
- Python: reframed FPT experience around Python tooling
- CI/CD: GitHub Actions in MyEnglish project highlighted
- Git: already prominent in Skills

⚠️ Gaps (not added to CV — real experience needed):
- FastAPI / Django: no evidence in CV
- PostgreSQL: only SQLite3 present
- Docker: not mentioned

Suggested next step: build a small FastAPI + PostgreSQL CRUD project to close the top 2 gaps.
```

## Common Mistakes

| Mistake | Fix |
|---|---|
| Adding "FastAPI (learning)" to Skills | Don't. Flag it as a gap instead. |
| Adding skills because user says "I'll learn it this week" | Still a gap. Don't add it. |
| Rewriting job titles to match JD | Don't change actual job titles — only bullet descriptions |
| Fabricating a GitHub repo URL | Use only URLs already in the CV |
| Removing all non-JD skills | Keep a full Skills section — only reorder, don't gut it |
| Skipping gap analysis | Always show the match matrix before rewriting |
| Adding a tool to Skills that's ONLY in your head | Must appear somewhere in the CV (Skills, Experience, or Projects) |
