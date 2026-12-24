# How games create a sense of speed

**Reliability:** page fetching was blocked by the network allowlist. Cited findings come from search-result extracts, not full pages. "Code" = read in `index.html`. Inferences = my suggestions or calculations.

## What do games do?

### Takeaway
Keep the rider big, warp the world around it (FOV up, camera lagging), and stream near objects past.

### Cited Findings
- **SSX (2012):** the Need for Speed team taught them that on acceleration the camera gets closer and falls behind — [GamesRadar](https://www.gamesradar.com/the-need-for-speed-team-helped-turn-ssx-into-a-high-speed-downhill-racer). Its very tight third-person view is described as "intensifying the feeling of speed" — [EA](https://www.ea.com/en-gb/news/ssx-question-session-3)
- **Formula Fusion:** on throttle the camera moves back while zooming; craft size stays roughly constant, background warps. Slim objects (streetlights, poles, fences) pass in the middle distance — [Unreal](https://www.unrealengine.com/developer-interviews/how-formula-fusion-nailed-the-feeling-of-fast)
- **Mass Effect:** Citadel sprint changed only FOV, not speed — [PC Gamer](https://www.pcgamer.com/games/rpg/vile-treachery-when-you-ran-on-the-citadel-in-mass-effect-it-just-changed-the-fov-to-make-it-look-like-you-were-going-faster)
- **Redout 2:** cameras, blur, reflections, real-time FOV — [Unreal](https://www.unrealengine.com/en-US/blog/the-real-engine-driving-redout-2-s-liquid-fast-graphics)
- **Project: Haste (FPS):** FOV follows *change* in velocity; dash lines scale with speed — [Game Developer](https://gamedeveloper.com/programming/how-wall-running-and-high-speed-movement-works-in-project-haste)

### Inferences
- Sources disagree on camera direction (SSX closer, Formula Fusion back). In neither does the hero shrink.

### Gaps
- No developer source with values for Steep, Riders Republic, 1080, Alto's, Mario Kart, Burnout, F-Zero, Wipeout, Sonic, Subway Surfers. Nothing found on scaled speedometers.

## Which concrete values exist?

### Takeaway
Few published numbers: +8 to +10° FOV, one of them reached in 0.2 s.

### Cited Findings
- Third-person tutorial: vertical FOV 40→50, 0.2 s transition, above a speed threshold — [Magic Pig](https://infinitypbr.gitbook.io/magic-pig-games/juicy-actions/quick-start-and-demos/third-person-game-tutorial/3.-juicy-player-speed)
- SuperTuxKart fan mod: max +8°, threshold 70% of top speed, lerp 4.0, brief pull-back on boost — [forum](https://forum.supertuxkart.net/thread-200.html)
- Controlled study: wider FOV significantly raises perceived velocity; *strong* blur lowers it; higher camera at high speed raises it — [Holm et al. 2017](https://rd.springer.com/chapter/10.1007/978-3-319-55834-9_14)
- Blur did not improve player experience in Split/Second — [Sharan et al. 2013](https://people.csail.mit.edu/lavanya/motionblur.html)
- Contrary on height: an ice-skating developer had to bring the camera nearer the ground — [itch.io](https://itch.io/post/10684504) (anecdotal)

### Inferences
- Skip radial blur: weak evidence, GPU cost.
- Portrait 390x844: vertical FOV 62 = only 31° horizontal; 75 = 39°. Side cues must be very close to appear.

### Gaps
- Study effect sizes not retrieved.

## How do they make the start powerful?

### Takeaway
Tie effects to the *event* (boost, velocity change), not to top speed. Ours arrive after the drop-in is over.

### Cited Findings
- Turbo example: camera pulls back and shakes slightly, as if struggling to keep up — [Packt](https://packtpub.com/en-lu/product/game-development-patterns-with-unity-2021-9781800200814/chapter/the-game-design-document-3/section/camera-ch03lvl1sec20)
- Speed lines worked better triggered by boosts than computed from velocity — [SuperTuxKart](https://forum.supertuxkart.net/thread-200.html)
- Over-the-top animation; subtle motion reads as nothing happening — [Roblox forum](https://devforum.roblox.com/t/how-to-make-a-game-feel-like-its-speedy/641035)

### Inferences
**Likely culprits (code, portrait):**
1. In the first 2 s `view` goes 5.2→8.4 (line 2890): camera 8.7→14 m away, rider ~16%→10% of screen height; then 10.3 once aligned with the kicker (~8%). He shrinks while accelerating.
2. Groom lines depend only on `vW.x` (line 2056): parallel to travel, so nothing streams towards the camera.
3. FOV barely moves: 62→64, plus 3° between 9 and 16 m/s. Streaks start at 9.5 m/s (34 km/h), about 4.5 s in.
4. First edge flags at z=98, 23 m after the start (~4 s), then every 12 m, about 16–20 m sideways.
5. Camera lag is removed as the run begins.

**Suggested values, by priority:**

| # | Change | Value |
|---|---|---|
| 1 | Rider size | `view` fixed at 5.0–5.5 until the kicker |
| 2 | FOV, vertical | 56 at gate → 66 at 2 s → 75 at 60 km/h. With `view` fixed, distance falls 9.8→6.8 m automatically (the SSX move) |
| 3 | Drop kick | +8° in 0.2 s, release over 0.8 s |
| 4 | Lag | rider escapes 0.8–1.2 m, recovered in 0.7 s |
| 5 | Pitch | 25–29° → 16–20°, camera ≥1.2 m above snow; check both kickers and signs stay visible |
| 6 | Cross-slope ground marks | irregular ridges, ruts, blue shadow bands: every 1–1.5 m for the first 25 m, then 3–4 m |
| 7 | Near props | bamboo poles/low flags 2–3 m beside each lane, from 3 m after the gate; every 4 m, then 6–8 m |
| 8 | Spray | burst of 25–40 puffs at push; then continuous, rate ∝ speed, thrown towards camera |
| 9 | Pose | two arm pushes, then deep tuck by 1 s; jacket flutter |
| 10 | Streaks | burst 0.5 s at drop; continuous only above 45 km/h, at screen edges |
| 11 | Shake | 0.15 s at push; micro-rumble above 50 km/h |

- Mark rates: 1.2 m at 3 m/s = 2.5/s; 3.5 m at 17.5 m/s = 5/s. Keep spacing >1.2 m at top speed or marks may appear to run backwards at 30 fps.
- HUD: avoid showing 11 km/h at the drop. Hide the number until ~30, or show a filling bar. If scaled, scale the result card's takeoff km/h too.
- With reduced motion (`calm()`): keep 1, 6, 7, 9; drop 3, 4, 10, 11.

## What kills the sense of speed?

### Takeaway
Nothing near to compare against, a shrinking hero, effects always on.

### Cited Findings
- Sense of speed depends mostly on how much detail passes by — [BeamNG forum](https://www.beamng.com/posts/974670/) (opinion)
- Too wide an FOV makes objects look smaller and farther — [Fanatec](https://fanatec.com//us/en/explorer/games/gaming-tips/optimizing-fov-for-sim-racing-getting-the-view-right/)
- With velocity-computed lines, players could sit at max speed and never see them — [SuperTuxKart](https://forum.supertuxkart.net/thread-200.html)

### Inferences
- Widening FOV without moving closer shrinks the rider: always change both.
- Pulse effects (drop, lane change, kicker entry); constant ones fade from attention.

### Gaps
- No source found measuring adaptation in games.
