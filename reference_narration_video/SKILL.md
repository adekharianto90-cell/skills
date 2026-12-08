# Reference-Faithful Narration Video

## Clarify the brief before you generate

- Ask the user which brief applies when the wording leaves it open, and write the answer down in one sentence before you generate anything.

- Treat a request to follow only the shape of a reference as a shape only brief, and treat a request to make a video exactly like a reference as an exact copy brief.

- Never switch between those two briefs on your own, and never assume that liking a reference means copying its scenes.

## Extract character shape without copying scenes

- Watch the reference and write the character shape in plain words before you generate, covering head proportion, body proportion, eye style, outline weight, palette, hair, clothing and gender for each named character.

- Save two or three anchor frames from the reference or from approved scenes and lock them as the style anchor before you generate anything.

- Write the style lock as measurable traits plus explicit bans, such as flat colours with no skin texture and no wrinkles, thin black outlines, primitive shapes, and a blurred background.

- List the reference scenes, named characters, locations and props that must not reappear under a shape only brief, and check each new scene against that list.

- Keep one named character tied to one identity across every clip, and never let a reference frame of a different named character become the model for that character.

- Build every new scene from the script and the voice windows, and use the reference only for the shape traits you wrote down.

## Build silent motion-graphic clips to the voice

- Keep every character silent with a closed mouth and no lip movement, and let the uploaded voice carry all narration.

- Give every clip one fast crisp pose-to-pose character movement, such as walking, pointing, peeking, nodding, turning the head, or raising an arm, with a distinct start pose and a distinct end pose, and keep the mouth closed through the whole movement.

- Move fast between the start pose and the end pose, then hold the end pose, and change pose about every two seconds.

- Never use slow sinusoidal sway or drift to suggest movement, and never fix stillness by enlarging a sway.

- Treat slow zoom or pan alone as camera movement, not character movement, and never deliver a still image with only a zoom as a finished clip.

- For each keyword word in the narration, move or cut the camera to highlight the object, action, or location that word names, and change framing on key words, not only on narration beats.

- Match each clip exactly to its voice window for length, aspect ratio and frame rate, and check those values on the rendered file rather than on the plan.

- Read every on screen value from the script first, such as a clock time, and make the rendered frame show that exact value.

- Add no captions unless the user asks for them, and add captions only in post-production, never inside a generated image.

- When captions are used, build them from the timestamped voice word timings, so each caption shows the words actually spoken at that time, and keep each caption to two to four words.

- Check caption wording at several sampled times against the voice, and fix any caption that paraphrases the script instead of matching the spoken words.

## Verify every frame before you claim the video is done

- Inspect actual frames from each finished clip, and compare each frame side by side with the shape traits you wrote down.

- Compare every new scene frame side by side with the anchor frames, not only with the written traits, and regenerate any frame that drifts toward realistic detail.

- Inspect frames from the start, the middle, and the end of each clip, and check that the mouth stays closed and the movement stays in style at each point.

- Check that the start, middle, and end frames show different poses, not the same pose with only a zoom, and regenerate any clip where the pose does not change.

- Check identity, gender, hair, clothing, head proportion, eye style, outline and palette for every named character in every clip.

- Check that no two characters overlap or penetrate each other, and that every head and face stays whole and separate, and shift the positions and re-render any clip where heads or bodies fuse.

- Check every prop against every character body in the frame, and shift or re-render any prop card that intersects a body.

- Check textured ground and foliage shapes against the real object, and regenerate any grass drawn as small boxes instead of tapered blades.

- Check every character and prop fully inside the frame at the left and right edges, and reframe any head, body or prop cut by the edge.

- Check captions and payoff cards against characters and hats in the frame, and move any text that overlaps a face, head or hat.

- Check on screen text word by word against the script, and fix any repeated word or transcript fragment before delivery.

- Check that no forbidden scene, character or prop from the reference appears under a shape only brief, and that every readable value matches the script.

- Check that every required sign, board, or book text appears whole in the wide shot, with no letter cut at the frame edge, and fix the framing before you render.

- Check every narration beat against the frame shown for that beat, and confirm the frame shows the object, action, or location named in that beat, and replace any generic frame that does not match.

- Check that the camera framing changes for each keyword word to show the object named by that word, and replace any clip where the camera stays on a generic frame while a keyword word names a specific object.

- Check that no legible background text appears beyond the readable values in the script and captions added in post-production, such as a sign, calendar or shop name that names the reference title or a reference character, and regenerate any clip that contains it.

- Check that each recurring prop keeps the same model in every clip, such as the same television set, and regenerate any clip where the prop model changes.

- Fix every mismatch you find and inspect the fixed frames again, and claim a clip is done only after that inspection passes.

- Report a duration, a size or a match only after you measured it on the delivered file, and say plainly what you have not yet checked.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Ask the user for a still image of each named character when the reference video leaves hair, clothing or gender unclear.

- Offer the exact copy brief as a separate task when the user wants the reference scenes themselves, and keep its clips apart from shape only clips.

- Use the cartoon 3D short skill when the user asks for that three dimensional cartoon style instead of a reference driven motion graphic.
