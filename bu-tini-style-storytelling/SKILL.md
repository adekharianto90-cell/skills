---
description: Create short-form storytelling videos in the Bu Tini style
  from the reference video: very large round heads, small bodies, thick
  black outlines, flat warm colours, flat 2D cutout characters in a
  detailed 3D Indonesian market stall (warung), a central everyday
  mystery prop, readable clock times, and large bold white captions.
  Use when the user asks for a video like the Bu Tini video, in the
  Bu Tini style, gaya Bu Tini, jam jeruk, or a warung market story in
  this style.
name: bu-tini-style-storytelling
---

# Bu Tini Style Storytelling Skill

## Purpose

Create short-form narration videos in the exact visual style of the
Bu Tini reference video — a warm Indonesian market (warung/pasar)
mystery with a simple everyday-science explanation — without copying
that video's plot, scenes, or characters unless the user explicitly
asks for an exact replica.

Use this skill to turn a new story idea or script into:
- a visual direction and character bible in this style;
- a scene-by-scene storyboard;
- image-generation prompts;
- image-to-video or text-to-video prompts;
- narration, caption, and sound guidance;
- continuity checks across scenes, especially for readable times
  and for the central prop.

## Source video — measured facts

The style is defined from the reference video the user supplied
(`workspace/user/media_library/video/a4/a4d4babc27d594c15f22464678aed7f6d8b2179272bf23eb9561cca3fe47fb48.mp4`):

- **Duration: 88.72 seconds, 1080x1920, vertical 9:16, 30 fps.**
- **Setting:** one wooden market stall (warung) — the whole story
  stays in or just in front of that stall.
- **Central prop:** a white digital table clock powered by two green
  oranges/limes (jeruk nipis/asam) on a plate, wired to the clock.
- **Cast archetypes:** Bu Tini (ibu warung berhijab coklat), Fajar
  (pegawai muda berbaju biru), and groups of three ibu-ibu pembeli
  berhijab warna-warni.
- **Story shape:** an odd daily routine, doubt from an outsider,
  a conflict, the prop failing, a simple science explanation,
  and a warm ending where the routine continues.
- **Captions:** large bold white text with a thick black outline,
  centred near the bottom, only 2–4 words per frame, changing
  word-by-word with the narration.

This skill defines a **visual production direction** based on that
observed style. It does not claim to identify the exact software,
model, or workflow used by the creator of the reference video.

## Core visual identity

### Character design — the most important lock

Characters are flat 2D cutout illustrations, not realistic 3D people:

- **Very large round heads** — the head is roughly half the
  character's total height, almost as wide as it is tall, with a
  smooth round/oval shape.
- **Small bodies** — short torso, short arms and legs, simple
  rounded hands; the body is clearly secondary to the head.
- **Simple dot eyes** — large black oval/dot eyes with a small
  white highlight; no detailed irises, no eyelashes.
- **Thick, clean black outlines** around the whole silhouette,
  head, hijab, and clothes.
- **Flat warm colours** with only light, soft shading — no
  photorealistic skin texture, no gloss, no painterly strokes.
- **Faces read through eyebrows and mouth only:** thick short
  eyebrows (raised = worried, angled down = angry/suspicious,
  flat = calm), a small straight or curved mouth, kept **closed**.
  Add sweat drops for panic and wide round eyes for shock.
- **Hijab:** a large smooth rounded hijab that frames the whole
  face in one flat colour (Bu Tini: brown; other ibu-ibu: peach,
  turquoise/teal, pale yellow), with a small gold/yellow pin or
  bead at the chin.
- **Men:** short black hair with a simple fringe, same large round
  head and dot eyes; Fajar wears a plain light-blue t-shirt.
- **Clothing:** flat blocks of colour — green apron/baju over a
  light-blue long sleeve for Bu Tini, striped sarong/skirt
  (green-yellow or orange-yellow stripes) for the ibu-ibu,
  plain t-shirt for the young man.

Do not redesign a character between scenes. Do not turn a male
character into a woman in a hijab, or vice versa. Do not shrink
the head to a realistic proportion — the oversized round head
*is* the style.

### Environment design — the warung

Build the world as a detailed, dimensional 3D environment around
flat characters:

- **The stall counter is the foreground barrier:** a dark-brown
  wooden counter with visible wood grain and plank seams runs
  across the lower third of most shots. Characters stand *behind*
  it; buyers stand *in front* of it on brick paving.
- **Back wall:** pale mint-green plaster, peeling and stained in
  patches, with low wooden shelves holding blue/orange boxes,
  woven baskets, and small jars with coloured lids (white, blue,
  pink, yellow).
- **Roof:** corrugated metal, rusty brown-white, with exposed
  wooden beams; a single bare hanging bulb.
- **Floor/pavement:** grey stone tiles inside, red-grey brick
  paving outside the stall.
- **Market props on the counter:** woven baskets of green fruit,
  plates of chillies/cabbage/vegetables in green, red, and purple,
  a hanging balance scale, a blue cup.
- **Lighting:** warm daylight, soft shadows, slightly muted and
  lived-in — not saturated storybook colour, not dark or moody.
  A warm yellow glow behind the stall in late-afternoon shots.

Keep the stall layout fixed: same counter, same wall, same shelves,
same basket positions, unless the script moves to a new time of day.
Change the *light* for morning / midday / night, not the *layout*.

### The central prop — an everyday object with a secret

Every story in this style needs one ordinary object that behaves
oddly, shown in close-up insert shots so the viewer can read it:

In the reference it is the **orange battery clock**:
- a small white rectangular digital clock, green seven-segment
  LCD digits on a dark screen;
- **two green oranges/limes** on a white plate with a thin blue
  rim, side by side;
- a **copper-coloured nail** in one fruit and a **grey/silver
  (zinc/seng) nail** in the other, with orange, yellow, and black
  wires linking fruit to fruit and fruit to clock;
- a small white spark/star flash where a wire touches a nail when
  the circuit is made;
- when the fruit is fresh the clock runs; when it wrinkles, turns
  pale, and dries out, the digits fade and the clock stops.

For a new story, invent an equivalent prop (a different fruit,
tool, or household object) and give it the same treatment: two or
three close-up inserts, the same prop in the same place on the
counter in every wide shot, and a visible change (fresh → wrinkled/
pale/empty) that tracks the story.

**Clock/time rule:** if the script names a time, the clock in the
frame must show exactly that time — e.g. 07:00, 07:13, 12:18,
16:40, 02:13 in the reference. Read every time from the script
first, write it in the scene plan, and check it on the rendered
frame. Never let a generated clock show a random time.

### Composition and camera

Default framing, in order of frequency in the reference:

1. **Medium shot behind the counter** — character from waist up,
   centred, counter across the bottom, shelves behind. The
   default shot for dialogue and reaction.
2. **Close-up insert** — clock digits filling the frame, or the
   two fruits on the plate with wires and nails. Use for the
   hook, the failure, and the explanation. No character in frame.
3. **Wide group shot** — three ibu-ibu standing shoulder to
   shoulder in front of the stall, same height, looking at the
   counter. Use for gossip, doubt, and the crowd reaction.
4. **Over-the-counter / top-down insert** — a hand reaching in
   from the top of frame to touch a wire, nail, or fruit.

Camera movement is minimal: static holds, a slow push-in on a
reaction, a slow pan across the counter. No handheld shake, no
fast whip pans, no spinning. Cut on a change of subject or time,
not in the middle of a gesture.

### Captions

Captions are part of the look, not an afterthought:

- Large bold sans-serif white text, thick black outline,
  centred near the bottom, over the counter, never over a face.
- Only **2–4 words per caption frame**, following the narration
  word-by-word (e.g. "Jamnya lapar", "Bu Tini", "tiap Senin",
  "tidak pernah", "baterainya").
- Wording must match the spoken narration exactly.
- **Add captions in post-production, never inside the generated
  image.** Image models misspell them; the spelling and timing
  are checked in the edit.

### Animation language — motion graphic, not full animation

- Characters **do not speak on screen**: mouths stay closed,
  no lip movement / lip-sync. Narration comes only from the
  voice-over.
- Motion is expressive still poses + slow zoom/pan: a head turn,
  an eyebrow raise, arms crossing, a hand pointing, a hand
  picking up a fruit or a coin.
- One clear action per clip. A hand entering frame to plug in a
  wire is a whole shot.
- Expression changes are the acting: worried → suspicious →
  angry → relieved → smiling. Change eyebrows, eye size, and
  mouth shape; do not redraw the character.

## Story formula (Bu Tini shape)

Use this beat shape for a new story in this style, with new
characters and a new prop — do not reuse the Bu Tini plot:

1. **Hook (0–10 s):** a strange daily routine at the warung,
   stated plainly. The clock/prop is shown working.
2. **Routine:** the rule is repeated every day / every Monday /
   every Saturday — the same time, the same two fruits, the
   same gesture.
3. **Doubt:** a newcomer (young employee, new buyer) thinks it
   is superstition or a trick and says so, or quietly tests it.
4. **Conflict:** the newcomer breaks the routine — sells the
   fruit, unplugs the wire, throws the prop away — and takes
   the money / credit with pride.
5. **Failure:** the prop stops. Digits go blank / fade to
   88:88, the fruit wrinkles and turns pale, the crowd stares.
   Show the empty plate.
6. **Explanation (simple science, one idea):** the fruit's acid
   + two different metals = a tiny electric current, enough for
   a small clock. One sentence, one everyday analogy, no lecture.
7. **Warm ending:** the routine is restored, the newcomer now
   does the feeding himself every Monday, the stall is calm
   again. Final wide shot of the stall, clock showing the
   correct morning time.

Keep the tone warm and a little mysterious, never horror, never
mocking the villagers. The twist is kind: the "magic" has a
simple, true explanation.

## Workflow

Follow these steps in order unless the user asks for only one
deliverable.

### 1. Understand the story

Identify: premise and central odd routine; characters and their
relationships; the central prop and how it works; location (the
warung) and time of day for each beat; emotional tone; the one
science idea; the ending.

Do not invent plot facts that contradict the supplied script.
If a critical detail is missing (e.g. what metal, what fruit,
what time), make a sensible, clearly stated creative assumption.

### 2. Create a character bible

For every recurring character, define: name/role; large round
head proportion; face, eyes, eyebrows, hair/hijab colour;
clothing and accessories; base colours; personality expressed
through posture and expression.

Write one concise **character lock description** for reuse in
every image prompt. Repeat the same defining details in every
scene where that character appears.

Example lock (Bu Tini, from the reference — reuse only when the
user wants Bu Tini herself):
> Bu Tini, middle-aged Indonesian market woman, very large round
> head about half her height, small body, simple black dot eyes,
> thick black outlines, flat warm colours, brown hijab framing her
> round face with a small gold pin at the chin, green apron over a
> light-blue long-sleeved top, calm/worried/suspicious expressions
> shown by eyebrows and mouth only, mouth closed.

### 3. Create an environment bible

Define the warung once: dark-brown wooden counter with wood
grain, peeling mint-green wall, wooden shelves with blue/orange
boxes and jars, corrugated rusty roof, hanging bulb, brick
paving, woven baskets, plates of produce. Note the fixed
positions of the clock, the plate, and the basket.

Write one **environment lock description** and reuse it for every
scene in that location.

### 4. Create a prop bible

For the central prop, define: exact object, colours, size,
materials, wires/nails if any, where it sits on the counter,
its fresh state, and its failed state (wrinkled, pale, empty,
digits blank). List every clock time the script requires and
the state of the prop at that time.

### 5. Break the script into scenes

For each scene, specify: 1. scene number and duration; 2. story
beat; 3. location and time (and the exact clock reading, if any);
4. characters present; 5. visible action (one only); 6. emotion;
7. camera framing and movement; 8. narration/caption words;
9. sound effects and ambience; 10. transition to the next scene.

For narration videos, match the existing motion-graphic
convention when the user uses it: **9:16 clips of exactly 10.00
seconds**, aligned to voice windows so they can be concatenated
and the voice laid over from 0:00. Check duration, size, and
frame rate on the rendered file, not on the plan.

### 6. Write image prompts

Each image prompt should include these layers in order:

1. **Style lock:** Bu Tini style — flat 2D cutout characters
   with very large round heads, small bodies, thick black
   outlines, in a detailed 3D Indonesian market stall.
2. **Character lock:** exact recurring character descriptions.
3. **Environment lock:** exact warung description.
4. **Prop lock:** exact central prop, its state, and (if shown)
   the exact clock time.
5. **Action:** one clear, frozen moment.
6. **Composition:** shot size, camera angle, subject placement,
   counter across the bottom.
7. **Lighting and palette:** warm daylight, soft shadows, muted
   mint green, dark wood brown, flat warm clothing colours.
8. **Format:** vertical 9:16 unless the user requests another
   aspect ratio.

Describe a single coherent frame. Do not ask an image model to
render multiple panels, or to render the caption text inside
the image.

### 7. Write video prompts

For image-to-video or text-to-video prompts, describe: what
moves; how the character moves; what the camera does; what
remains still; the intended pace; the duration; continuity
constraints.

Prefer one primary character action and one camera movement per
shot. Explicitly preserve the oversized round head, clothing,
prop, and warung. Keep mouths closed and add no lip-sync.
Avoid asking the model to change the scene layout during a
short clip unless the transition is intentional.

### 8. Dialogue, narration, and subtitles

- Keep narration natural, concise, and easy to understand.
- Match each caption to the narration word-for-word, 2–4 words
  per caption frame.
- Separate spoken narration, sound effects, and on-screen
  captions in the plan.
- Use Indonesian by default when the user writes in Indonesian;
  otherwise follow the requested language.
- Recommend large bold white captions with a thick black outline
  near the lower safe area, added in post-production.
- Do not place captions over faces or over the clock digits.

## Prompt templates

### A. Character reference image

``` text
Create a clean character reference of [CHARACTER DESCRIPTION].
Visual style: Bu Tini style — flat 2D cutout cartoon character with a
VERY large round head about half the character's height, small body,
thick clean black outline, simple black dot eyes, flat warm colours,
expressive thick eyebrows, mouth closed. Full body, neutral standing
pose, front three-quarter view, uncluttered plain background. Preserve
the exact head proportion, hijab/hair, face shape, clothing,
accessories, body proportions, and colour palette. This is a model
sheet for visual consistency across a Bu Tini style storytelling
animation.
```

### B. Scene image — warung medium shot

``` text
A Bu Tini style storytelling frame. Show [CHARACTER LOCK] performing
[A SINGLE CLEAR ACTION] behind a dark-brown wooden market stall counter
in [ENVIRONMENT LOCK: peeling mint-green wall, wooden shelves with
blue and orange boxes and jars, corrugated rusty roof, hanging bulb,
brick paving].

The character is a flat 2D cutout illustration with a very large round
head, small body, thick black outline, simple dot eyes, and consistent
clothing. The stall is a detailed dimensional 3D environment with
[RELEVANT MATERIALS AND PROPS, INCLUDING THE CENTRAL PROP AND ITS STATE,
AND THE EXACT CLOCK TIME IF SHOWN].

Composition: [SHOT SIZE, e.g. medium shot waist-up], [CAMERA ANGLE],
character centred behind the counter, counter across the lower third,
clear focal point. Lighting: warm daylight, soft shadows, muted earthy
palette. Keep the character design and environment consistent with the
other shots. Vertical 9:16 composition. No text, no captions, no
watermark in the image.
```

### C. Scene image — close-up insert (clock / prop)

``` text
A Bu Tini style close-up insert. Show [CENTRAL PROP LOCK, e.g. two green
oranges on a white plate with a thin blue rim, copper nail in one fruit,
grey zinc nail in the other, orange/yellow/black wires to a small white
digital clock] on a dark-brown wooden counter.

The clock display reads exactly [TIME, e.g. 07:00] in green seven-segment
digits. The fruit is [fresh / wrinkled and pale]. A small white spark
flash where a wire touches a nail [if the circuit is being made].

Composition: tight close-up, top-down / low angle as specified, prop
centred, wood grain visible. Lighting: warm daylight, soft shadows.
Detailed dimensional 3D prop and counter, flat illustration style for
any hand in frame. Vertical 9:16 composition. No text except the clock
digits, no captions, no watermark.
```

### D. Image-to-video animation

``` text
Animate this frame as a short Bu Tini style storytelling shot.
Character action: [ONE SIMPLE ACTION, e.g. raises eyebrows, points at
the clock, picks up a green orange].
Facial expression: [EXPRESSION CHANGE, eyebrows and eyes only].
Secondary motion: [OPTIONAL SMALL MOVEMENT, e.g. a hand entering frame].
Camera: [ONE CAMERA MOVE, OR STATIC WITH A SLOW PUSH-IN].
Keep the very large round head, small body, thick black outline, face,
proportions, clothing, and colours unchanged. Keep the mouth closed,
no lip movement. Preserve the 3D warung environment, the counter,
object positions, lighting, and the central prop and its state.
Motion should be smooth, restrained, and readable. No character
morphing, flicker, extra limbs, drifting props, or sudden background
changes. Duration: [DURATION]. Aspect ratio: 9:16.
```

### E. Negative prompt / avoid list

``` text
Avoid photorealistic humans, fully realistic 3D characters, glossy
plastic character rendering, anime styling, painterly textures on the
character, realistic head proportions, small/normal-sized heads, thin
or missing outlines, inconsistent character design, changing clothes,
changing facial features, extra fingers or limbs, distorted hands,
warped faces, talking mouths or lip-sync, flickering, duplicate
characters, floating props, a clock showing a wrong or random time,
unreadable text, random logos, watermarks, excessive motion blur,
cluttered composition, and abrupt camera movement.
```

## Continuity rules

Before finalizing prompts, check:

- Is each recurring character described consistently, with the
  same oversized round head, hijab/hair, and clothing?
- Are clothing, accessories, body proportions, and colours
  unchanged?
- Does the warung retain the same counter, wall, shelves, roof,
  and prop positions?
- Does the central prop stay in the same place and change only
  as the story requires (fresh → wrinkled/pale → replaced)?
- Does every clock reading match the script exactly?
- Does the lighting remain plausible across adjacent shots
  (morning / midday / night)?
- Does the screen direction make sense between cuts?
- Are props held in the correct hand and placed consistently?
- Does each shot depict only the action intended for that moment?
- Is the camera movement physically and temporally plausible?

If a generation tool supports reference images, use the same
approved character reference and location reference for every
relevant scene. A written description alone may not guarantee
exact visual consistency.

## Output format

When asked to create a complete short-video package, deliver:

1. **Visual direction** — one-paragraph summary of the style.
2. **Character bible** — reusable descriptions for all characters.
3. **Environment bible** — reusable description of the warung.
4. **Prop bible** — the central prop, its states, and every
   required clock time.
5. **Scene breakdown** — numbered scenes with duration, action,
   camera, narration/caption words, and sound.
6. **Image prompts** — one prompt per scene or shot.
7. **Video prompts** — one motion prompt per generated clip.
8. **Audio and caption plan** — narration, ambience, sound
   effects, and caption placement.
9. **Continuity checklist** — any details that must remain fixed,
   especially head proportion, prop state, and clock times.

If the user asks only for a prompt, provide only the relevant
prompt rather than the full package.

## Defaults

Unless the user specifies otherwise:
- aspect ratio: 9:16 vertical, 1080x1920, 30 fps;
- target platform: YouTube Shorts / TikTok / Instagram Reels;
- language: Indonesian when the request is in Indonesian;
- visual style: Bu Tini style — very large round heads, small
  bodies, thick black outlines, flat warm colours, 2D characters
  in a detailed 3D warung;
- lighting: warm daylight, soft shadows;
- palette: peeling mint green, dark wood brown, flat warm
  clothing colours, green fruit, white clock;
- animation: motion graphic, restrained, expressive, readable;
  mouths closed, no lip-sync;
- clips: 10.00 seconds each when built to a voice-over, aligned
  to voice windows;
- captions: large bold white with black outline, 2–4 words,
  added in post-production, not generated inside images.

## Important distinctions

- **This skill is style-only.** A new story in this style uses
  new characters, a new prop, and new scenes. It does not reuse
  Bu Tini, Fajar, the orange-clock stall, or the orange-battery
  plot unless the user explicitly asks for an exact replica or
  for Bu Tini herself.
- **vs `2-5d-cartoon-storytelling`:** that skill is the general
  2D-cutout-in-3D-environment direction (any village setting,
  normal cartoon proportions). This skill is the specific Bu Tini
  look: oversized round heads, the warung counter framing, the
  central mystery prop with close-up inserts, readable clock
  times, and word-by-word bold captions.
- **vs `cartoon-3d-short`:** that skill is a Remotion/three.js
  code pipeline, bean-head characters, English only, no captions.
  This skill is prompt-based, Indonesian by default, with
  captions and a motion-graphic (still-pose) performance.
- **vs `reference_narration_video`:** that skill is the
  verification discipline for following a reference (shape-only
  vs exact-copy briefs, 10.00 s clips, frame-by-frame checks).
  Use it together with this skill when the user supplies a
  reference video and a voice-over: this skill supplies the
  look, that skill supplies the brief and verification rules.
