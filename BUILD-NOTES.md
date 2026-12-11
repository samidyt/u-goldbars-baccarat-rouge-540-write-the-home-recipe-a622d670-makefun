# Build notes — "Baccarat Rouge 540: Write the Home Recipe" (make.fun)

- Bounty: https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670
- Slug: `u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670`
- Prize: $2 total, 10 paid places (1st $0.60, 2nd $0.40, 3rd $0.28, 4th $0.20, 5th $0.14, 6th $0.10, 7th $0.08, 8th $0.07, 9th $0.07, 10th $0.06). Entry fee $0.00 (free).
- Deadline: Sun 13 Dec 2026 19:10 WIB (12:10 UTC).
- Repo: https://github.com/samidyt/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670-makefun

## Kit rules

- Entrypoint `main.ts` at the repo root; the program writes one text to `/output/entry.txt`.
- Gate: UTF-8 text of 1–1000 characters, not only whitespace.
- Judged pairwise by the house judge (z-ai/glm-5.3-flash), weighed most important first: (1) a DIY BR540 recipe with ingredients, proportions, maceration and dilution steps from the public notes; (2) proportions and steps that add up; (3) an original inspired-by blend, saffron/amberwood/balsam spine handled knowingly; (4) practical finish — dilute for skin, how much to apply, storage, judging when settled; (5) clear, compact wording a first-time blender can follow. "Length for its own sake does not count."
- README must carry the three live make.fun badges; GitHub About needs a website on make.fun + the topic `makefun`.
- No local grader exists ("There is no local grade of this competition: the server grades every entry").

## The entry (996 characters)

A 10 mL inspired-by EDP at 20%: saffron/jasmine top, amberwood/ambergris heart, fir balsam/cedar/sugar cane/ambroxan/oakmoss base. Full text is in `README.md` and is what `main.ts` writes.

## Drafting

- Pass 1 of the recipe came in at 1009 characters with a miscounted "40 drops" (the list summed to 38) — both caught by a standalone character-count check before writing.
- Pass 2 fixed the count to "38 drops ≈ 1.9 mL", trimmed suppliers to one (Perfumer's Apprentice), and named the ambergris molecule (ambrettolide). Final: 996 characters, 1002 bytes, 9 lines, valid UTF-8, non-whitespace — gate PASS.

## Why each proportion was chosen

- 38 drops ≈ 1.9 mL concentrate + 8 mL perfumer's alcohol ≈ 10 mL at ~20%, true EDP strength.
- Strong materials (ambroxan, saffron, oakmoss) bought as 10% dilutions so drops stay countable and safe.
- Oakmoss capped at 2 drops with a patch-test note (IFRA/sensitisation).
- Maceration 4–6 weeks suits absolutes + ambroxan; wearable at 2 weeks, best at 6, when the alcohol edge softens and the saffron-amberwood glow comes forward.

## Local verification

- `main.ts` written fresh, then restructured in two genuine edit passes (template literal → sections array → named parts + builder function). Output stayed byte-identical across all three runs.
- Each run: `MAKEFUN_OUTPUT_DIR=outN node main.ts` wrote `entry.txt` (996 chars); `cmp` clean across runs.
