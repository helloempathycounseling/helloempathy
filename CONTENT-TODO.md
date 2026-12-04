# Content still needed from Namika

The site works without any of these. Each one has a matching
`<!-- TODO (Namika): ... -->` comment in the HTML where it would go.

## To confirm (already on the site)
- [ ] First-person wording ("I'm Namika...") across the site
- [ ] The free consultation is 15 minutes
- [ ] Reply time of one to two business days
- [ ] In-person sessions in Baltimore
- [ ] Group counseling is currently offered
- [ ] The quote on the About page is hers. If not, remove it.
- [ ] Naming Created for Greater on the About page
- [ ] The short topic descriptions on the Services page
- [ ] Fees on Services and in the Home FAQ: free 15-minute consultation, $200 first
      session, $175 each session after (typically 45 minutes), no insurance, receipt
      for every payment. Proposed by Rizwan on Dec 4, 2026. Namika to confirm.
- [ ] Payment line: cash, check, Zelle or card. Card payments are not set up yet;
      confirm the list once they are, and whether HSA or FSA cards work.
- [ ] Cancellation line: 24 hours' notice, $75 fee for late cancellations and missed
      sessions. Namika to confirm, and the same terms need to be in the consent form
      clients sign.
- [ ] The Good Faith Estimate section on Services (wording supplied by Rizwan,
      Dec 4, 2026). Namika to confirm with her board or liability insurer.
- [ ] Telehealth only for now. The site says in-person sessions are coming soon.
      Update when she has a room.
- [ ] Groups: Services says no group is running yet and invites people to email
      what they are looking for. Update when a group has a topic and a start date.
- [ ] The questions in the pre-filled email (Contact page). The site no longer asks
      people to leave out private health details, so client email will contain them.
- [ ] Degree names exactly as on her diplomas
- [ ] Clinical supervision wording (from her Board record: approved 9/2/2026 to
      supervise LGPCs). Add format and availability. Say if she prefers "LCPC-S".
- [ ] The vector logo in `assets/brand/` (heart traced from the original artwork)

## Placeholder wording written for her (marked DRAFT in the HTML)
- [ ] "Why Hello Empathy" section on About (the puzzle heart with one piece missing)
- [ ] "Empathy comes first..." line under Meet Namika on Home

## To add when ready
- [ ] A few lines in her own words on why she does this work (Home and About).
      Two questions to ask her: why did you choose this work, and what is a
      first session with you like? Use her answers nearly word for word.
- [ ] Fees for group counseling and supervision
- [ ] When superbills are set up: add a line on the fees section saying clients with
      out-of-network benefits can ask for one to send to their insurer
- [ ] Phone number or online booking link (Contact)
- [ ] Age range for minors (Home FAQ)
- [ ] Couples counseling, if offered (Home and Services)
- [ ] Privacy practices and Good Faith Estimate notices. Check with her board
      or liability insurer whether these are required on the website.
- [ ] Photos: her office or telehealth space, a wider portrait, something of Baltimore
- [ ] Whether the practice email is on a plan suitable for client email

## Site backlog (for Rizwan)
Done Dec 4, 2026:
- DNS moved to Cloudflare (free plan; IONOS is still the registrar).
- contact@ and namika@helloempathycounseling.com forward to the practice Gmail.
  namika@ is the default sending address in Gmail. The site shows the contact@ address.
- Hosting moved to Cloudflare Pages. The site files now live in `site/`.

Still to do:
1. On or after Dec 6, 2026: turn off GitHub Pages, make the repo private, bring `main`
   up to date and make it the branch Cloudflare publishes. This waits two days because
   some networks keep sending visitors to the old GitHub copy for up to 48 hours after
   a nameserver change, and turning GitHub off sooner would show them an error page.
   Until then, do not change `main`: GitHub still serves the old layout from it.
2. Transfer the domain registration from IONOS (renewal is August 20, 2027)
