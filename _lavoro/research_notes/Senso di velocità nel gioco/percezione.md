# Perceiving speed on screen

**[measured]** = published study, read via search extracts only (page fetches were blocked). **[game]** = measured in the current `index.html`, 390x844, line L. Everything else under Inferences is my reasoning.

## Optical flow, edge rate, camera height

### Takeaway
The start really is visually slow: high camera, and no marks crossing the direction of travel. Fix these first.

### Cited Findings
- [measured] Edge rate (texture edges passed per second) and global flow (speed / eye height) add up in speed judgements; edge rate explains more of the variance — [Larish & Flach 1990](https://corescholar.libraries.wright.edu/psychology/367)
- [measured] Simulator drivers with a high eye drove faster than with a low one: height makes speed look lower — [TRR 2004](https://journals.sagepub.com/doi/abs/10.3141/1899-11), [replicated 2006](https://informahealthcare.com/doi/abs/10.1080/15389580600851927)
- [measured] Apparent conflict: a third-person camera at 60° made the car seem faster, but it orbited at constant distance rather than simply rising — [Holm et al. 2017](https://link.springer.com/chapter/10.1007/978-3-319-55834-9_14)

### Inferences
[game] Flow = speed / camera height above the snow:

| t (s) | km/h | height (m) | eye-heights/s |
|---|---|---|---|
| 0 | 11 | 5.4 | 0.6 |
| 1 | 18 | 5.5 | 0.9 |
| 2 | 25 | 5.0 | 1.4 |
| 4 | 37 | 2.6 | 4.0 |
| 7 | 58 | 1.4 | 11.5 |
| 9 | 68 | 4.2 | 4.5 |

- Walking is about 0.9 eye-heights/s (1.4 m/s, 1.6 m eye). The first second is walking pace or less, hence "2 km/h".
- By geometry, halving camera height doubles flow. At 2.2 m, t=1 gives 2.3 instead of 0.9.
- At t=9 the camera rises on the kicker and flow drops 60% just before take-off. Delay that rise until the lip.
- [game] The groomed lines are `sin(vW.x * 12.)`: parallel to travel, so they add **zero** edge rate. Speed lines start only at 9.5 m/s (34 km/h), so the start has none.
- Add crosswise marks every ~1.5 m with irregular spacing: 2 edges/s at 11 km/h, 12 at 63.
- Avoid strobing: spacing must exceed twice the travel per frame. At 63 km/h that is 0.6 m at 60 fps, 1.2 m at 30 fps. Never widen the spacing downhill, or edge rate falls while the rider accelerates.

### Gaps
- No published "x eye-heights/s feels fast" threshold found.
- Sizes of the eye-height effect are paywalled.

## Field of view

### Takeaway
Widening the lens is the best-supported camera trick; in this code it also moves the camera closer.

### Cited Findings
- [measured] Third-person racing at 30 and 70 m/s: wider geometric FOV significantly raised perceived speed, at 90° and 120°; benefit beyond 120° is unclear — [Holm et al. 2017](https://link.springer.com/chapter/10.1007/978-3-319-55834-9_14)
- [measured] In a standard simulator drivers overproduced speed by 10%; changing geometric FOV changed perceived speed — [Diels & Parkes 2010](https://pureportal.coventry.ac.uk/en/publications/geometric-field-of-view-manipulations-affect-perceived-speed-in-d/)
- [measured] Sickness symptoms rose at image scale 0.5 and 2.0 versus 1.0 — [Human Factors 2001](https://api.crossref.org/works/10.1518%2F001872001775992552)

### Inferences
- In portrait, vertical FOV 64° is only 32° horizontal; 80° is 42°. Fast flow must come mainly from the bottom of the frame.
- [game] FOV barely moves today (64 → 62 → 67). Distance is `view / tan(fov/2)`, so raising `fov` alone also brings the camera closer and keeps the rider's size.
- [game] Trial: `fov` 80 during the run, pitch 0.30 before the swing. Snow at the bottom of the screen moved 41-49% faster from t=2 to 6 s, but only 18% at t=1. **FOV alone does not fix the start.**
- Suggested: 60 → 80 at the push, then hold. Test above 85 for distortion.

### Gaps
- Holm's percentages and FOV axis not confirmed. No sickness data for phones held in portrait.

## Periphery, contrast, blur, shake

### Takeaway
Sharp, high-contrast things near the camera beat blur.

### Cited Findings
- [measured] In a narrow-view headset walking speed looked too slow straight ahead; looking sideways or down corrected it — [Banton et al. 2005](https://works.swarthmore.edu/fac-psychology/1)
- [measured] Runners' underestimation of visual speed was significant only when the periphery was masked — [Caramenti et al. 2019](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2019.02344/full)
- [measured] Uniform low contrast looks slower. Distance fog looks **faster**: people drove 67.9 km/h clear, 51.3 in fog, 104.4 when near areas were veiled instead — [Pretto et al. 2012](https://elifesciences.org/articles/00031)
- [measured] Motion blur: no effect on perceived speed in [Sharan et al. 2013](https://people.csail.mit.edu/lavanya/motionblur.html); strong blur **reduced** it in [Holm et al. 2017](https://link.springer.com/chapter/10.1007/978-3-319-55834-9_14)
- [measured] Viewpoint oscillation strengthens self-motion by raising perceived speed; random jitter works by another route — [Apthorp & Palmisano 2014](https://openresearch-repository.anu.edu.au/items/2e4c9ccb-d7d4-4429-acba-a193c4693e87)

### Inferences
- White on white is the uniform low-contrast case: darken near marks, fade far ones (the existing fog from 70 m helps).
- Put poles, nets or snow clods 2-4 m from the rider's path, every ~5 m, sweeping past the lower corners.
- Skip full-screen blur. Use a small vertical bob (start at 2-4 cm, tune by eye) growing with speed; disable it with reduced motion.

### Gaps
- Nothing found on camera shake in racing games, nor "Tan et al.".

## A powerful start

### Takeaway
Evidence is thin: stage a visible jump in flow.

### Cited Findings
- [measured] Displays simulating self-acceleration (jitter/oscillation added to forward flow) can give more compelling self-motion — [Palmisano et al.](https://ro.uow.edu.au/articles/journal_contribution/Accelerating_self-motion_displays_produce_more_compelling_vection_in_depth/27740703)

### Inferences
In the first 0.6 s, together:
1. Camera drops from 5.4 to ~2.2 m (flow x2.5) once the line is chosen.
2. Rider pulls 1-2 m ahead, then the camera catches up.
3. FOV opens 60 → 80.
4. Snow burst, and streaks from the first metre.
5. Gate posts and crosswise marks sweep past close by.

Check: at least 2 eye-heights/s by t=1, never falling before the lip. Verify both kickers stay visible while choosing.

### Gaps
- No numeric threshold for perceived visual acceleration found.
