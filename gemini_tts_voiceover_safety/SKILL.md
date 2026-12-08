# Safe Gemini TTS Voiceover

## Generate narration only

- Send only the narration text to `gemini-tts.py` in the `--text` argument.

- Never put a style instruction, voice direction or other meta text inside the narration text.

- Pass `--style ""` explicitly on every call so the helper adds no spoken style sentence.

- Set `--voice` and `--model` from the script requirements and keep the same values for every file in one batch.

- Write each file to its own output path and keep a list of completed files so a quota stop does not lose track of what is done.

## Verify each file before use

- Transcribe the first 10 seconds of each new voiceover file before you mux or render with it.

- Check that the transcript starts with the script narration and contains no style sentence and no language that is not in the script.

- Check duration with `ffprobe` and confirm non silence with `ffmpeg` volumedetect before you use the file.

- Regenerate any file that fails the transcript check with `--style ""` and narration only text.

- Re transcribe the regenerated file and use it only after the opening passes the same check.

- Do not mux, render or upload a batch until every file in the batch has passed the opening check.

## Handle quota and repair

- On a 429 quota response, stop the batch and wait for the quota reset instead of retrying in a loop.

- Resume from the first missing or failed file in the completed list and do not regenerate files that already passed.

- When a defect is found in finished files, regenerate each affected file, verify each opening again and only then rebuild the video.

- Report which files were regenerated and which checks they passed before you claim the voiceover is clean.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Use the built in spoken audio skill when Gemini quota is exhausted and a built in voice fits the script.

- Test one file and transcribe its opening before you generate a full batch, so a wrong setting is caught on one file instead of many.
