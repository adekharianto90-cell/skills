---
description: Create consistent 2.5D cartoon storytelling videos with
  flat 2D cutout characters, thick black outlines, expressive simple
  faces, and detailed 3D environments. Use when planning scenes, writing
  image/video prompts, building storyboards, or maintaining visual
  continuity for vertical short-form videos.
name: 2-5d-cartoon-storytelling
---

# 2.5D Cartoon Storytelling Skill

## Purpose

Create short-form animated stories in a consistent visual style: **2D
cutout-style cartoon characters composited into detailed 3D
environments**. The target look is a hybrid 2.5D storytelling aesthetic,
not fully realistic 3D and not a conventional flat 2D cartoon.

Use this skill to turn a story idea or script into: - a visual direction
and character bible; - a scene-by-scene storyboard; - image-generation
prompts; - image-to-video or text-to-video prompts; - dialogue,
narration, and subtitle guidance; - continuity checks across scenes.

## Core visual identity

### Character design

Characters should look like illustrated 2D cutouts: - simple, readable
silhouettes and rounded shapes; - thick, clean, dark outlines; - flat or
lightly shaded color fills; - expressive eyes and clear mouth shapes; -
minimal facial detail, with expressions readable at phone-screen size; -
consistent head shape, body proportions, clothing, hairstyle,
accessories, and colors between shots.

Do not redesign a character between scenes unless the story explicitly
requires a costume or appearance change.

### Environment design

Build the world as a detailed, dimensional 3D environment: - believable
room or outdoor layout with clear depth; - textured walls, floors,
furniture, shelves, doors, windows, props, and background objects; -
natural object scale and spatial relationships; - soft shadows and warm,
cinematic practical lighting; - environments that feel lived-in and
support the story.

For Indonesian everyday-life stories, suitable settings may include a
small warung, village house, neighborhood alley, kitchen, roadside
stall, or modest shop. Choose only what the script calls for.

### Composition and lighting

Default visual treatment: - warm, slightly cinematic lighting; - soft
but visible contact shadows; - earthy, muted colors such as wood brown,
cream, muted green, and restrained pastel accents; - clear separation
between foreground character and background; - readable staging with
uncluttered focal points; - varied cinematic framing: wide shot, medium
shot, close-up, insert shot, and overhead/top-down shot when motivated.

### Animation language

Keep character motion simple and intentional: - small body shifts, head
turns, blinks, hand gestures, and readable reactions; - limited 2D
cutout movement rather than complex realistic skeletal animation; - use
camera movement to add depth: gentle push-in, pan, tilt, or controlled
tracking; - avoid excessive motion, jitter, warping, or unnecessary
camera movement.

## Workflow

Follow these steps in order unless the user asks for only one
deliverable.

### 1. Understand the story

Identify: - premise and central conflict; - characters and their
relationships; - location and time of day; - emotional tone; - key
visual action in each beat; - ending or twist, if present.

Do not invent important plot facts that contradict the supplied script.
If a critical detail is missing, make a sensible, clearly stated
creative assumption.

### 2. Create a character bible

For every recurring character, define: - character name or role; -
approximate age range only if relevant to the story; - body shape and
proportions; - face, eyes, hair, and defining features; - clothing and
accessories; - base colors; - personality expressed through posture and
facial expression.

Write one concise **character lock description** for reuse in every
image prompt. Repeat the same defining visual details in every scene
where that character appears.

### 3. Create an environment bible

For every recurring location, define: - layout and important
landmarks; - wall, floor, and furniture materials; - lighting direction
and color temperature; - recurring props and their positions; -
background details that must remain stable.

Write one **environment lock description** and reuse it for every scene
in that location.

### 4. Break the script into scenes

For each scene, specify: 1. scene number and duration; 2. story beat; 3.
location and time; 4. characters present; 5. visible action; 6. emotion;
7. camera framing and movement; 8. dialogue or narration; 9. sound
effects and ambience; 10. transition to the next scene.

Each scene should communicate one clear visual idea. For a short video,
keep shots concise and avoid packing too many unrelated actions into one
prompt.

### 5. Write image prompts

Each image prompt should include these layers in order:

1.  **Style lock:** 2D cutout cartoon characters in a detailed 3D
    environment, 2.5D storytelling aesthetic.
2.  **Character lock:** exact recurring character descriptions.
3.  **Environment lock:** exact recurring location description.
4.  **Action:** one clear, frozen moment.
5.  **Composition:** shot size, camera angle, subject placement, and
    focal point.
6.  **Lighting and palette:** warm cinematic lighting and the
    established colors.
7.  **Format:** vertical 9:16 unless the user requests another aspect
    ratio.

Image prompts should describe a single coherent frame. Do not ask an
image model to render multiple storyboard panels in one image unless the
user explicitly requests a contact sheet.

### 6. Write video prompts

For image-to-video or text-to-video prompts, describe: - what moves; -
how the character moves; - what the camera does; - what remains still; -
the intended pace; - the duration; - continuity constraints.

Prefer one primary character action and one camera movement per shot.
Explicitly preserve character design, clothing, props, and environment.
Avoid asking the model to change the scene layout during a short clip
unless the transition is intentional.

### 7. Dialogue, narration, and subtitles

-   Keep dialogue natural, concise, and easy to understand.
-   Match each line to the character who speaks it.
-   Separate spoken dialogue, voice-over narration, and sound effects.
-   Use Indonesian by default when the user writes in Indonesian;
    otherwise follow the requested language.
-   Subtitle wording must match the spoken line.
-   Recommend large, high-contrast subtitles near the lower safe area,
    with a dark outline or backing for readability.
-   Do not place subtitles over important faces or actions.
-   Do not ask image-generation models to render long, exact subtitles
    inside the image. Add subtitles during editing for accurate spelling
    and timing.

## Prompt templates

### A. Character reference image

``` text
Create a clean character reference of [CHARACTER DESCRIPTION].
Visual style: 2D cutout-style cartoon character with a thick clean dark outline,
simple rounded shapes, flat colors with subtle shading, expressive eyes and
readable facial expressions. Full body, neutral standing pose, front three-quarter
view, uncluttered plain background. Preserve the exact hairstyle, face shape,
clothing, accessories, body proportions, and color palette. This is a model sheet
for visual consistency across a 2.5D cartoon storytelling animation.
```

### B. Scene image

``` text
A 2.5D stylized cartoon storytelling frame. Show [CHARACTER LOCK] performing
[A SINGLE CLEAR ACTION] in [ENVIRONMENT LOCK].

The character is a flat 2D cutout-style illustration with a thick clean dark
outline, simple rounded shapes, expressive eyes, and consistent clothing and
proportions. The surrounding location is a detailed dimensional 3D environment
with [RELEVANT MATERIALS AND PROPS].

Composition: [SHOT SIZE], [CAMERA ANGLE], [SUBJECT POSITION], clear focal point.
Lighting: warm cinematic practical lighting, soft contact shadows, muted earthy
palette. Keep the character design and environment consistent with the other
shots. Vertical 9:16 composition.
```

### C. Image-to-video animation

``` text
Animate this frame as a short 2.5D cartoon storytelling shot.
Character action: [ONE SIMPLE ACTION].
Facial expression: [EXPRESSION CHANGE].
Secondary motion: [OPTIONAL SMALL MOVEMENT].
Camera: [ONE CAMERA MOVE, OR STATIC].
Keep the 2D cutout character's outline, face, proportions, clothing, and colors
unchanged. Preserve the 3D environment, object positions, lighting, and camera
orientation unless the specified camera move requires a change.
Motion should be smooth, restrained, and readable. No character morphing,
flicker, extra limbs, drifting props, or sudden background changes.
Duration: [DURATION]. Aspect ratio: 9:16.
```

### D. Negative prompt / avoid list

``` text
Avoid photorealistic humans, fully realistic 3D characters, glossy plastic
character rendering, anime styling, painterly textures on the character,
thin or missing outlines, inconsistent character design, changing clothes,
changing facial features, extra fingers or limbs, distorted hands, warped faces,
flickering, duplicate characters, floating props, unreadable text, random logos,
watermarks, excessive motion blur, cluttered composition, and abrupt camera
movement.
```

## Continuity rules

Before finalizing prompts, check:

-   Is each recurring character described consistently?
-   Are clothing, accessories, body proportions, and colors unchanged?
-   Does the location retain the same layout and recurring props?
-   Does the lighting remain plausible across adjacent shots?
-   Does the screen direction make sense between cuts?
-   Are props held in the correct hand and placed consistently?
-   Does each shot depict only the action intended for that moment?
-   Is the camera movement physically and temporally plausible?

If a generation tool supports reference images, use the same approved
character reference and location reference for every relevant scene. A
written description alone may not guarantee exact visual consistency.

## Output format

When asked to create a complete short-video package, deliver:

1.  **Visual direction** --- one-paragraph summary of the style.
2.  **Character bible** --- reusable descriptions for all characters.
3.  **Environment bible** --- reusable descriptions for all locations.
4.  **Scene breakdown** --- numbered scenes with duration, action,
    camera, dialogue, and sound.
5.  **Image prompts** --- one prompt per scene or shot.
6.  **Video prompts** --- one motion prompt per generated clip.
7.  **Audio and subtitle plan** --- narration, dialogue, ambience, sound
    effects, and subtitle placement.
8.  **Continuity checklist** --- any details that must remain fixed.

If the user asks only for a prompt, provide only the relevant prompt
rather than the full package.

## Defaults

Unless the user specifies otherwise: - aspect ratio: 9:16 vertical; -
target platform: YouTube Shorts / TikTok / Instagram Reels; - language:
Indonesian when the request is in Indonesian; - visual style: 2D cutout
characters + detailed 3D environment; - lighting: warm cinematic; -
palette: muted earthy colors; - animation: restrained, expressive, and
readable; - subtitles: added in post-production, not generated inside
images.

## Important distinction

This skill defines a **visual production direction** based on the
described reference aesthetic. It does not claim to identify the exact
software, model, workflow, or GitHub repository used by the creator of
any reference video.
