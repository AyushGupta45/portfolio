# Projectdex catalogue

The index opens with `04 / PROJECT INDEX`, a Geist heading and a labelled search field. It places the nine existing images in restrained 16:9 containers, with a neutral matte background where the full image has a different aspect ratio. The screen content stays undistorted and uncropped. The nine optimized catalogue thumbnails load eagerly. The compact About cards retain lazy loading. Thin borders, quieter metadata and the existing ivory surface distinguish the work from the hardware around it.

| Group | Projects in catalogue order |
|---|---|
| Featured | ScrapeFlow, MeetAI, TradeSafe |
| Additional | AssignmentHub, DNS Toggler, Cricklytics, EduTract, Guardian Bank Chatbot |
| Earlier | Spotify Clone, Wanderlust, Simon Says |

Curation is defined in the navigation registry and flows to the shared compact About cards. Entry numbers come from the underlying project registry and remain stable during search. Earlier projects retain their original positions in sibling navigation even though the catalogue places earlier work after additional and employer-related entries.

`ProjectCard` accepts a typed `project` and `variant` of `featured`, `standard` or `compact`. Every card is one canonical native link with its project title as the accessible name. The media is decorative inside that named card, and detail screenshots have concise alternatives. Featured uses an ivory secondary surface and a larger name. Compact uses the same media height ratio and tighter body spacing. Text-led restricted records use the same component and an intentionally absent media area.

Search uses the approved controlled `SearchInput`. Case-insensitive substring matching includes the existing name, tagline, technology and category fields. A polite count shows results as the query changes, and the native input and Clear button retain editing and focus. Empty results explain what can be searched. Group headings are skipped when no entry matches. There is no additional filtering or sorting control. The display container uses one column below 34rem, two from 34rem, and three from 49rem. [ProjectCard](../../../src/components/bag/panels/project-card.tsx) · [Case-study inventory](02-PROJECT-DETAILS.md)
