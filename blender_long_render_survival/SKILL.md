# Blender Long Render Survival

## Launch the render detached from the agent session

- Start any Blender render expected to run longer than one agent session as a systemd service, not as a background process in the session.

- Keep a copy of the unit file in the project workspace, and install that copy to /etc/systemd/system before you start the service.

- Run `systemctl daemon-reload` and enable the service, then start it and confirm it stays up after the launching session ends.

- Confirm the launch with three checks together: `systemctl is-active` reports active, a Blender process is running, and a new frame lands in the frames folder.

## Preserve finished frames on resume

- Set the render output to skip existing frames, with `use_overwrite=False` in the Blender Python render code, so a restart resumes from the first missing frame.

- Never delete finished frames to restart a render, and remove only stale frames from an older scene version after you confirm the new scene replaces them.

- Keep the frame count and the last finished frame number in the monitor report, so loss or duplication is visible at once.

## Watch the render with a monitor

- Add a monitor with `cron.add` that wakes every five minutes for a multi day render, and less often only when the user asks for a different cadence.

- Make each monitor run check the same three signals: service active, Blender process running, and a new frame since the last check.

- Make the monitor restart the service from the last unfinished frame when a check fails, and report only when the render finishes or needs the user.

- Report each segment and frame state once, and skip a notice whose segment and frame match the last report, so a duplicate check does not send the same notice twice.

- Run any watchdog or `pgrep` check in its own exec call without the render pattern in the same command line, so `pgrep` cannot match the calling shell.

## Recover after a VM restart

- Expect unit files in /etc to vanish after a VM restart or replacement, and treat a missing service as the first check after any restart.

- Reinstall the unit from the workspace copy, run `systemctl daemon-reload`, enable and start the service, then verify the three signals again.

- Keep finished frames on disk across the restart, and let the skip existing setting resume the render without re-rendering them.

## Finish and stop the render

- Verify the final file on disk before you stop anything, and check its duration, size and segment count against the plan.

- Stop and disable the render service after the final file passes that check, so a restart loop cannot overwrite the final file with a half file.

- Remove the monitor cron after the final file passes, and verify the final file is still intact after you stop the service.

- Send the finish notice once with the verified duration and size, and do not send another notice for the same finished render.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Use the blender code film skill for building the world, shots and materials, and use this skill only for keeping a long render alive.

- Render stills first and get approval before a full render, so a long render never runs on an unapproved scene.
