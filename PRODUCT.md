# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS, no build step, no framework. Content lives in `js/data.js`; `js/app.js` renders hash routes. Must open by double-click (file://) and on any static host.

## Users

- Primary: the BTS SIO examination jury and teachers, who read the portfolio to check that each competence of the referential is understood and backed by evidence (AP projects, internships, personal tutorials, tech watch).
- Secondary (inferred, not confirmed): internship tutors and recruiters looking at a network and systems administration student.

## Product Purpose

Present the competences of the BTS SIO, option SISR, so a reader can understand:
- what each competence covers, explained in the student's own words;
- which projects (AP) and internships demonstrate it, and what the student did there;
- the detail of each internship: company presentation, its IT department, missions carried out;
- what the student produced himself (tutorials);
- the tech watch: why the subject, which tools, which method, what was found.

Success: the structure is complete and working while content is still being filled in ("en construction").

## Positioning

A SISR student's portfolio: the evidence is infrastructure work (networks, servers, services, security), so the portfolio should read like the documentation an administrator writes.

## Operating Context

Read on a desktop by a jury, possibly projected or printed. Read section by section, jumping between a competence and its evidence. The portfolio is filled progressively over the two years of training.

## Capabilities and Constraints

- Sections: home, competences (Bloc 1, Bloc 2 SISR, Bloc 3 cybersecurity), competence detail with linked evidence, AP projects, internships, tutorials, tech watch, synthesis matrix.
- Empty fields render as "À compléter"; the structure must work with no content.
- Language: French.
- Undecided: student name, school, years, companies, projects, tutorial topics, tech-watch subject. None of these may be invented.

## Evidence on Hand

None yet. No name, no projects, no internships, no tutorials, no tech-watch subject have been provided. Do not fabricate any of them; competence explanations are a first draft for the student to rewrite.

## Product Principles

1. Every competence must lead to its evidence in one click, and every piece of evidence back to its competences.
2. Unfinished is visible, never hidden: missing content is shown as "À compléter".
3. Facts only: nothing about the student, companies or projects is invented.
4. One data file to edit; the student never touches rendering code.

## Accessibility & Inclusion

Readable when printed or projected; keyboard navigable; sufficient contrast.
