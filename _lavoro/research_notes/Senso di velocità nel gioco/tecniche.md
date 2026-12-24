# Conveying speed cheaply in three.js on phones

**[S]** = source; **[C]** = calculated or read in our `index.html`; **[M]** = my suggestion, tune by eye. Page fetches were blocked: [S] rests on search extracts, not full texts. Snippets rendered in headless Chrome, three 0.187; not timed on a phone.

## 1. What is wrong today

### Takeaway
Nothing on the snow crosses the direction of travel. Fix the ground first.

### Findings
- [C] Groomed lines on the run-in run parallel to travel (`sin(vW.x*12.)`): moving along them changes no pixel.
- [C] Streaks start at 9.5 m/s; the run starts at 3 m/s.
- [C] Portrait 62° vertical FOV is only 31° horizontal. Nets at ±16 m enter the frame only 58 m away, barely moving.
- [C] FOV grows about 5° in the whole run-in; camera ≈14 m behind.
- [S] Wider FOV significantly raises perceived speed; strong motion blur lowers it — [Holm et al.](https://rd.springer.com/chapter/10.1007/978-3-319-55834-9_14)

## 2. Ground detail (priority 1, 0 draw calls)

### Takeaway
Irregular transverse marks, filtered by pixel size *and* metres per exposure: antialiasing and smear together.

### Findings
- [S] Fade procedural detail with `fwidth` — [Quilez, band-limiting](https://iquilezles.org/articles/bandlimiting/); box-filter it analytically — [Quilez, filterable procedurals](https://iquilezles.org/articles/filterableprocedurals)

### Suggestions
```glsl
uniform float uStep;                    // speed * 1/30 s, max .5 m; 0 if reduced motion
float marks(vec2 p){                    // p = vW.xz
  float c=floor(p.x/1.1), q=p.y/2.4+h2(vec2(c,3.)), i=floor(q);
  float r=h2(vec2(c,i)), L=mix(.06,.25,r);              // half length, m
  float d=(fract(q)-mix(.35,.65,h2(vec2(i,c+9.))))*2.4;
  float w=max(fwidth(p.y),uStep);                       // pixel or shutter
  float cov=max(0.,min(d+w*.5,L)-max(d-w*.5,-L))/w;     // exact box filter
  float ex=abs(fract(p.x/1.1)-.5)*1.1, fx=fwidth(p.x);
  return cov*smoothstep(-fx,fx,.08+.42*r-ex)*(1.-smoothstep(.6,1.2,w));
}
```
- Mix towards `tint` at 40–60%. Raw marks look like bricks: wobble the edges with `vn`. For a hard cartoon smear, use `L+=.5*uStep; w=fwidth(p.y)`.
- Never multiply noise coordinates by speed: the pattern swims. Change filter width, or crossfade two fixed scales.
- [C] Regular spacing P appears to reverse when speed/fps > P/2: at 14 m/s, 30 fps keep P > 0.95 m, or irregular.
- Ice chunks: one InstancedMesh, 150–200 × 8 triangles, 5–15 cm, at least 1 m off the riding line, recycled ahead.
- Poles 2.5–4 m from the line (after lane lock), every 6 m: 2.3 per second per side at 14 m/s. 24 × 30 triangles, 1 draw call.
- [C] Project notes report 42 calls and 244k triangles used; all this adds under 4k triangles.

## 3. Speed lines

### Takeaway
Draw spikes as triangles, not a full-screen noise quad; keep world-space streaks too.

### Findings
- [S] Usual recipe: noise in polar UVs plus radial `smoothstep` mask — [Godot Shaders](https://godotshaders.com/?p=16778)
- [S] PowerVR: opaque, then alpha-tested, then blended; [avoid `discard`](https://docs.imgtec.com/starter-guides/powervr-architecture/html/topics/rules/do-not-use-discard.html); average overdraw ideally 1, trouble consistently above 2 — [Imagination](https://blog.imaginationtech.com/improving-particle-systems-on-powervr/). May not transfer exactly to Apple GPUs.
- [C] A quad blends all 1.3 MP (390×844 at ratio 2). My 36 triangles covered 1.8%, one call, antialiased by MSAA.

### Suggestions
```glsl
// position.x = line id 0..35, position.y = 0 tip, -1/+1 base; uT = floor(time*12.)
float i=position.x, s=position.y, A=6.2832*(i+h(i))/36.; vec2 d=vec2(cos(A),sin(A));
float tip=mix(1.15,.75,uK*h(i+90.)), w=mix(.01,.035,h(i+50.))*step(h(i+20.),uK);
gl_Position=vec4(uC+(s==0.?d*tip:d*1.7+vec2(-d.y,d.x)*s*w),0.,1.);  // uC = travel vanishing point, NDC
```
- `h(n)=fract(sin(n*91.17+uT*47.3)*43758.5)`, uT modulo 64. `depthTest:false, depthWrite:false, side:DoubleSide, frustumCulled=false`, blending as in `BEHIND`, `renderOrder` just under the rider: rider and outline then cover the lines.
- `uK = smoothstep(6,14,speed)`, alpha `.5*uK`. White vanishes on snow: use `#a5cbff`.
- World streaks: 18 → 40 (480 triangles), from 5 m/s, length `clamp(.12*speed,.4,2)` m, opacity .25 → .7. Keep the existing camera-side exclusion.

## 4. Blur and spray

### Takeaway
No real radial blur. Put the blur into stretched particles.

### Findings
- [S] Simulated blur did not improve player experience in a racing game — [Sharan et al.](https://people.csail.mit.edu/lavanya/motionblur.html)
- [S] Neighbour sampling and multiple full-screen passes are costly on tiled GPUs — [Meta forum](https://communityforums.atmeta.com/discussions/dev-quest/kernelsconvolution-shaders-blur-bloom-edge-detection-etc--on-the-quest/722293) (opinion)
- [C] 8 taps at 1.3 MP = 10.5M reads per frame, 630M/s at 60 fps, plus an extra render target.
- [S] Few but large blended particles already cause overdraw; use shaped meshes — [Imagination](https://docs.imgtec.com/performance-guides/graphics-recommendations/html/topics/optimal-particle-rendering-on-powervr.html)

### Suggestions
- [C] Straight-line spray is 16/s: about 8 puffs alive.
- Raise to 60–90/s above 5 m/s: 30–40 alive, 0.1–0.35 m, 0.4–0.5 s. [C] A few percent of the screen.
- Add 20–30 instanced shards, stretched along velocity by `speed/30` m.
- Cap all effects near half a screen of blended area.

## 5. Camera and comfort

### Takeaway
FOV first, shake small, everything obeys reduced motion.

### Findings
- [S] Greater height at high velocity also raised perceived speed (Holm et al.). Geometry says the opposite for ground flow (angular speed ∝ speed/height): A/B test.
- [S] Shake: decaying trauma 0–1 driving smooth noise — [Bevy, after Eiserloh's GDC talk](https://bevy.org/examples/camera/2d-screen-shake/); squared trauma — [KidsCanCode](https://kidscancode.org/godot_recipes/3.x/2d/screen_shake/)
- [S] Visual velocity, not frequency or amplitude, dominated visually induced sickness — [Chen et al.](https://www.ieda.ust.hk/dfaculty/so/pdf/Chen-et-al-2012-EHF2012.pdf)
- [S] WCAG 2.3.3 (AAA): non-essential motion triggered by interaction must be disableable — [W3C](https://w3.org/WAI/WCAG21/Understanding/animation-from-interactions)
- [S] Offer settings for FOV, bobbing, blur — [Xbox XAG 117](https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/117)

### Suggestions
- `fov = 58 + 16*smoothstep(3,14,speed)`, change under 10°/s. `cam.view` holds rider size, so the camera closes from about 15 to 11 m by itself [C].
- Critically damped spring (existing `ease`): 95% in 4.7/w s; w = 3 for FOV. Exponential: `x += (g-x)*(1-exp(-λ*dt))`, 95% in 3/λ, steady lag speed/λ.
- Drop kick: rider pulls 0.8 m away, recovered in 0.6 s.
- Rumble 8–12 Hz, under 0.15°; impact under 1°, gone in 0.4 s. No roll, no slow sway.
- Reduced motion: fixed FOV; no shake, lag, lines or smear. Keep marks, poles, spray.

### Gaps
- No sourced numeric limit for FOV rate or shake; no iPhone timings. Measure on device.
