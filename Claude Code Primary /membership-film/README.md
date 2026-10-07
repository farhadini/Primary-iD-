# Membership film on /membership/ - ready to ship

What this adds: a "The membership in ninety seconds" section directly under the hero of
public/membership.html, playing the Primary iD Membership film (v8, 1:30, with captions).

Files
- membership-film.patch - applies cleanly to origin/main (c4b36d6). Changes public/membership.html
  (+21 lines: section + CSS) and adds public/videos/membership-film.vtt (captions).
- The video and poster are hosted on the Higgsfield CDN (d2ol7oe51mr4n9.cloudfront.net). To host
  them on the site instead, download both from the URLs in the patch into public/videos/ and
  change the src/poster to /videos/membership-film.mp4 and /videos/membership-film-poster.jpg.

Prompt for Claude Code
  From origin/main, create branch membership-film, run
  `git apply "Claude Code Primary /membership-film/membership-film.patch"`, commit
  "Membership page: add the membership film", push, and give me the Vercel preview URL.
  Do not merge to main until I approve.

Before going live (needs Dr. Gabi / OrthoFX sign-off): narration is a stand-in ElevenLabs voice,
Oral Genome report values are samples, and these claims need approval: "things a flat X-ray can't
show", software reading every X-ray, "gum disease is linked to heart disease and diabetes",
enamel "rebuild itself", aligners "worn only at night".
