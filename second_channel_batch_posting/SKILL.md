# Second Channel Batch Posting

## Plan the batch in small groups

- Split a large clip batch into groups of five episodes or fewer before you delegate any of it.

- Keep one running list of episode numbers, file paths and scheduled times, and mark each episode done only after you verify it in YouTube Studio.

- Skip an episode that is missing from the source channel and take the next episode in sequence, so each group still holds five uploads.

- Pause the daily auto schedule while you post a manual batch, and resume it only after the batch verifies.

## Verify the channel before each upload

- Open the channel switcher in YouTube Studio and confirm the second channel name before you upload the first file in a group.

- Confirm the channel name again at the start of each new group, because the active channel can stay on the main channel from earlier work.

- Stop before upload and switch channels when the name is wrong, and never upload a file until the name matches the target channel.

- Verify each scheduled video in Studio after upload, and record its scheduled time in the running list.

## Schedule and queue thumbnails

- Schedule each verified upload at its planned slot and check the Studio status reads scheduled before you move to the next file.

- Apply the custom thumbnail when Studio accepts it, and save the thumbnail file with the episode record when the daily limit blocks it.

- Queue every blocked thumbnail for the edit page after the limit resets, and list those episodes as pending until you apply them.

- Keep new clips out of Drive when the user ordered direct scheduling, and save them locally until Studio verifies the schedule.

## Resume after a failure

- Resume from the first episode that is not verified in Studio, and do not re-upload episodes that already show a scheduled status.

- Start a fresh delegated run for the next group after a context overflow, and carry the running list into that run instead of repeating finished groups.

- Report each group with episode numbers, scheduled times and any missing or thumbnail pending items, and report only what Studio verified.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Use the youtube clipper skill for cutting new clips, and use this skill only for scheduling a finished batch to the second channel.

- Test one group of five and verify it in Studio before you schedule the rest of a large batch.
