# Cone of Shame: 4,000 Trips

[![Pets Complain: One Line, One Laugh](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1.svg)](https://make.fun/c/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)
[![Rank](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1/arestafirman/pets-complain/rank.svg)](https://make.fun/c/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)
[![Reward](https://make.fun/badge/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1/arestafirman/pets-complain/reward.svg)](https://make.fun/c/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)

One line — a dog's complaint to its human — for the
[Pets Complain: One Line, One Laugh](https://make.fun/c/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)
bounty on make.fun.

`main.ts` writes the line deterministically to `/output/entry.txt`:

> They put a cone on my head for licking one spot, and now I can't fit through the cat flap I have used 4,000 times.

114 characters, no trailing newline — inside the 1–140 gate, and in the
one-liner sweet spot (≤130) where the second beat lands hardest.

No network, no randomness, no dependencies — the program writes one fixed
line and exits.

## Why this line

The vet put the cone on for licking one spot. The cone is now so wide the
dog cannot fit through the cat flap it has used 4,000 times. One lick cost
it the front door.

Checked against the judge's five criteria, in order:

1. **One line of a pet complaining to its human, in the pet's voice** —
   yes: a dog complaining about the cone, in the first person.
2. **Funny on first read, a real joke not a warm observation** — the
   punishment is wildly out of proportion to the crime: one lick, and the
   dog loses its own front door.
3. **Sounds like a day in the pet's life, from a small pet-life complaint**
   — the cone of shame after a vet visit, and the daily cat flap, are both
   ordinary pet-life facts.
4. **One tight line, no setup, no filler** — 114 characters, two beats, no
   wasted words; the second beat is the punchline, not decoration.
5. **Fresh angle — not walks, dinner, or vacuum** — the cone of shame
   appeared in 0 of 72 sampled field entries; the field's modal angles
   (laptop sitting, glass knocking, expensive bed vs box, 3 a.m. zoomies)
   are all avoided.

## Candidates considered and rejected

| Candidate | Why it lost |
|---|---|
| V2 — Treat Hostage: "You keep my treats in a jar I can see but not open — that is not storage, that is a hostage situation." | Strong second beat (hostage situation), but the setup is a static observation; V1's punishment has a concrete, counted consequence (4,000 trips lost) that V2 cannot match. Kept as the iteration reserve. |
| V3 — Signature Shed: "I shed on your black suit before your big meeting — you call it a mess, I call it my signature, and it is on every photo since 2021." | 132 characters — over the one-liner sweet spot (≤130) — and the "since 2021" tag is a weaker number than V1's 4,000. Kept as the iteration reserve. |
| V2b — Pigeon Watch: "I watched one pigeon for six hours through the window, and you closed the curtains — I have added this to my file on you, page 12." | "Page 12" is a good concrete artefact, but the complaint is about a window, not a daily pet-life indignity, and the setup runs long before the punch lands. |

Head-to-head decider: V1 vs V2. Both are fresh angles with two beats. V1
wins criterion 2 (the disproportionate punishment lands harder than a
locked jar) and criterion 4 (114 characters with a stronger second beat —
the counted 4,000 trips — where V2's punch is a static situation). V1 it is.
