# Adding content to the EXORA website

The site is plain HTML, CSS and JavaScript. Open any `.html` file in a browser; no build step is needed.

## Where each team's information goes

| Team | What they provide | File to edit |
|---|---|---|
| 1 Hardware | Specifications, product photos, CAD renders, scent mechanism, cleaning and maintenance | `content/products.js`, `content/technology.js`, `content/safety.js` |
| 2 VR | Plants and their content, headset/platform, VR or MR wording, screenshots | `content/plants.js`, `content/technology.js` |
| 3 Usability | Research objectives, methods, studies, approved results, consent, accessibility | `content/research.js`, `content/safety.js` |
| 4 Marketing | Pricing and availability, contact details, social links, settings and audiences, team names and photos | `content/products.js` (`pricing`), `content/site.js`, `content/applications.js`, `content/team.js` |

## Rules

- `null` means "not confirmed yet". The site shows it as **TBC** or as a "To be added by Team N" note.
- Product specs and pricing use `{ v: 'value', draft: true }` while a value is unconfirmed. Set `draft: false` once the team confirms it.
- Never enter numbers, results, quotes or safety statements until the owning team has approved them.
- When two teams disagree, add the conflict to `EXORA.conflicts` in `content/site.js` instead of choosing one.

## Images

Put images in `assets/` (for example `assets/plants/lavender.jpg`) and set the `image`, `photo` or `render` field to that path.
Placeholders written straight into a page look like this: `<figure class="media" data-ph="VR screenshot: garden overview" data-team="2"></figure>`. Replace the figure with an `<img>` when the picture arrives.

## Checking what is still missing

Click **Content status** in the footer of any page, or add `?review` to the address (for example `technology.html?review`). Missing items are outlined on the page and listed by team, together with open conflicts.
