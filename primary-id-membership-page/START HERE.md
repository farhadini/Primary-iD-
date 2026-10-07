# START HERE — building /membership on myprimaryid.com

For **Farhad**, not for Claude Code. Two minutes to read, then you're done.

---

## What to do

1. Open **Claude Code** and connect the repository **`farhadini/Primary-iD-`**.
   (On the web: claude.ai → Claude Code → connect GitHub → pick that repo.)
2. Drag this whole folder into the session, or point it at the folder on your Mac.
3. Paste the message below as your first message.
4. When it finishes, it opens a **pull request** — a proposed change, not live.
   Vercel builds a **preview link** from it automatically. Look at the preview.
5. If it's right, click **Merge**. That is the moment it goes live.

---

## Paste this

> Build the `/membership` page for this site.
>
> Read `brief/01 - Build brief.md` first — it is the full specification, including
> every headline, price, table and disclaimer, the compliance rails and the
> redirect that has to be removed.
>
> `brief/02 - Finished page (reference).tsx` is a working version of the page that
> has already been built and tested against this repo — use it rather than
> starting over, unless you find something wrong with it.
> `brief/03 - Both changes.patch` applies both changes at once.
>
> Open a pull request. Do not touch production or move any domain. When the
> Vercel preview is ready, give me the link.

That's it. If it asks a question you don't know the answer to, paste the question
back to me in the Cowork thread and I'll answer it.

---

## The one decision it may raise

The membership is now sold in **two tiers** (Subscribili PRD 1, 28 September):
Primary iD Express at **$99** as the one-time way in, and the **$499** membership.

**This page is built $499-only** — your decision on 22 September, that the $99 is
the new-patient offer and does not belong on the membership page. That still
stands unless you change it.

If you want the Express tier on the page too, tell Claude Code:

> Also add a short "two ways to start" block above the plan card: Primary iD
> Express, $99 once, the 40-minute first visit for self-pay new patients, no 3D
> scan and no member pricing; and the $499 membership. Keep $499 as the hero.

---

## What's in this folder

```
brief/
  01 - Build brief.md              The whole job, written for Claude Code
  02 - Finished page (reference).tsx   The page, already built and tested
  03 - Both changes.patch          Page + redirect removal, as one git patch
  screenshots/                     How it looked on desktop and phone

reference/
  Membership PRD v5.html           Why the membership is what it is
  Subscribili PRD 1 — what changed.md   The two-tier structure, 28 Sep
  Appendix A v2 — CDT codes.html   Every benefit with its code and our fee
  Landing page (membership section).html   The existing marketing page

fees/
  Confirmed fees.md                The numbers on the page, and where they came from
```

---

## Two things to know before it goes live

- **`/membership` currently redirects to Subscribili.** That 301 has to come out
  or the new page never shows. It is in the patch and in the brief; just don't be
  surprised if your browser still redirects afterwards — a permanent redirect
  caches hard. Test in a private window.
- **There is no "join" button yet.** The Subscribili URL was never confirmed in
  the site config. The page ships with one call to action; send me the real link
  and it becomes the second button.
