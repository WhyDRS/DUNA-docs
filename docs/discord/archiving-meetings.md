---
sidebar_label: Archive a meeting
---

# Add a public meeting record

Copy an existing Markdown record under `meetings/` and give the new record a date-based filename, title, and stable slug. Put the date plus a short agenda or summary in the body. The meeting sidebar and archive index update on the next build. Keep existing published slugs unchanged.

Only add a recording once its release has been approved and you have checked the public media playback. Pin the final file, use its **file** CID rather than a directory CID, and check it from an independent gateway. A CID does not guarantee that the file will remain available. To play an approved recording, save the meeting page as `.mdx` (keeping the same slug) and add:

```mdx
import MeetingRecording from '@site/src/components/MeetingRecording';

<MeetingRecording cid="REPLACE_WITH_APPROVED_FILE_CID" kind="audio" title="Meeting recording" />
```

Use `kind="video"` for video, and provide captions or an accessible summary where available. For an agenda without a recording, omit the player and say no public recording is listed. The player waits for the reader to load IPFS media and also offers a direct link.
