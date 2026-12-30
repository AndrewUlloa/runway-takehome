# API playground and sharing

Flows, states and rules for the Runway developer playground. Facts were checked on December 29, 2026. The design is a proposal and has not been agreed with Runway. Prices, model limits and task states are Runway's. Credit allowances, gifts, rewards, sharing and imports are ours.

**Designs:** [Runway Dev · Playground in Paper](https://app.paper.design/file/01MB1TA0P8W2TJDM2CRJB5FS5C)

**What is drawn:** every flow below, in light and dark at 1440, 768 and 390 px, with the scrolled views, menus, account states, focus order and motion. Smaller states sit on state boards at 1440 px in dark. French and Japanese are drawn on phones.

Related files, each the only source for its subject:

- `product-plan.md`: credit amounts, balances, roles and limits
- `flow-map.md`: flow IDs, releases and required states
- `legal.md`: terms, verification, sharing and gift rules

## What exists today

Runway already has a playground. It [launched for all API users](https://x.com/RunwayMLDevs/status/1970943422556144077), and [the developer site](https://dev.runwayml.com/) links models to it with "Try in Playground". This work is a redesign. The public pages describe trying a prompt and copying the request as code. We have not audited the signed-in screens yet.

| Product | Documented strengths | What we add |
| --- | --- | --- |
| [Black Forest Labs](https://help.bfl.ai/articles/8667153955-what-is-the-bfl-playground) ([open it](https://dashboard.bfl.ai/playground)) | The playground costs the same as the API. Every successful result exports Python, JavaScript or cURL. | Code is visible before the first run. The price and the credits paying for it sit beside the Run button. |
| [fal Sandbox](https://fal.ai/docs/documentation/model-apis/sandbox) | One prompt across several models, a cost estimate, search, and share links that work without an account and can be remixed. | Comparison ends in a decision: pick a result and leave with its code or a Model Router config. Sharing can carry a gift. |
| [OpenAI](https://developers.openai.com/api/docs/guides/image-generation) | Playground for the Image API. Some models may require organization verification. | Verification appears only when a model or location needs it, and the rest of the playground stays usable. |
| [Google AI Studio](https://ai.google.dev/gemini-api/docs/google-ai-plans) | Free quota with daily resets, then a paid key. | The remaining allowance and reset time are always visible. Switching to paid credits is an explicit choice. |

The competitor research has the full comparison. This table covers only what shaped the playground.

## Principles

1. Show the cost, and which credits pay for it, before every run.
2. Never move from free credits to paid credits without a choice by the person.
3. Everything on screen maps to a real API request.
4. A failed, blocked or canceled run keeps the prompt, inputs and settings.
5. A limit explains what happened, when it resets and what to do now.

## Layout

The playground uses the docs site's shell: the same header, sidebar and rounded page surface, so moving between a model page and the playground keeps everything in place.

**Links follow live pages.** A link appears once the page it leads to is live, and not before. Every page here is meant to go live. Until compare, history, sharing or import does, the sidebar, the start page and the finished result leave out their links and buttons, and the rest of the layout closes up. Both versions are drawn.

| Part | What it holds |
| --- | --- |
| Header | Docs navigation, search, help, language, and Playground marked as current. Signed out: Log in and Get an API key. Signed in: Console, project switcher, balance and account |
| Sidebar | **Playground:** Create, Compare, History, Shared. **Start from:** the six starting points. **Project name:** recent runs in the current project and All runs, only when signed in |
| Surface, left | The input: model, settings, prompt, cost and Run |
| Surface, right | The result above, and its code below |

Run is the only primary button on the page. The designs use the shared sample customer: Northlight, owned by Maya Chen, with Jonas Weber as a Developer.

| Width | Behavior |
| --- | --- |
| 1024 px and up | Full 240 px sidebar. Input beside the result, with code under the result |
| 768 to 1023 px | The sidebar is a 48 px strip of icons with names for screen readers and on focus. Input beside the result, with code under the result |
| Below 768 px | The sidebar opens from the header menu. Input, Result and Code are tabs, and Run stays fixed at the bottom. Dialogs fill the screen |

**Scrolling.** From 768 px up, the rounded surface never moves. Content scrolls inside it and is clipped by its corners. On phones its top corners stay under the header, and its sides keep an 8 px gap and a border. The sidebar, site menu and long menus fade over 32 px at an edge when more of the list is past it. Page content never fades.

| Page | What scrolls |
| --- | --- |
| Create and compare | The inputs and the result scroll separately. The page heading, cost and Run stay in view |
| Start, import, history, shared, gifts, shared creation and gift | The page. On phones, the surface closes with rounded bottom corners where the page ends, and any footer comes after it |
| Phone tabs | The open tab. The tabs and the action bar stay in view. The surface stays open at the bottom, because the action bar runs along the edge of the screen |

**Spacing.** Panes, gutters and gaps between sections use the design system's spacing tokens, which grow with the window. A page has the same padding on all four sides: 24 px at 1440, 20 px at 768 and 16 px at 390. Workspace panes use the panel padding instead. Padding inside controls is fixed.

**Menus.** No menu is the browser's own. The model picker is a searchable combobox, and a bottom sheet on phones. Size, length and code language are selects. Share and More actions are dropdown menus. A menu opens 6 px from its button or field and lines up with one of its edges. All of them follow the Menus section of the design system.

## Addresses

| Page | Address |
| --- | --- |
| Start | `/playground` |
| One model | `/playground/{model}` |
| Compare, history, everything shared | `/playground/compare`, `/playground/history`, `/playground/shared` |
| Gifts the person has sent | `/playground/gifts` |
| A shared creation or comparison | `/share/{id}` |
| A gift | `/gift/{code}` |

## Credits

The amounts, the 30-day purchase rule and the spending order are in the [product plan](product-plan.md). This file does not repeat the table. How the playground applies it:

- Trial and daily credits cover any playground model, image or video, if enough remains for the whole run. They don't work with the API.
- The header shows the **balance** the API can spend. An account that has only trial credits shows those instead, named as such: "95 trial credits", or "95 trial" on phones. A new account shows 0 credits until its owner accepts the terms.
- Trial credits and today's **free allowance** work only in the playground. They are shown beside Run and in the credits panel, with the trial end date or the daily reset time in local time.
- Text above Run states the cost in credits and dollars, which credits pay, and what is left afterward.
- If the free allowance can't cover the whole run, the person chooses to spend their balance. The two are never mixed silently.
- Free credits can't be called by an API key, gifted, transferred or refunded.
- Paid playground runs count toward the project's normal concurrency, daily and monthly limits.
- Refused requests can use credits. We say "Blocked requests can use credits" before the run, promise no refund, and show the actual charge after each refusal. Runway's [task failure page](https://docs.dev.runwayml.com/errors/task-failures/) says credits are not refunded for refused inputs, unlike other failures. The designs follow it: a refused input keeps its charge, and a refused result gives the credits back. Other Runway pages are less clear, so the second half is **unconfirmed**.

**Why this can't replace buying credits.** The allowance is small, belongs to the organization, never accumulates and needs a purchase in the last 30 days. More projects, keys or members don't add to it. Rate limits by account, device and payment method back it up.

## Flows

The IDs match the flow map.

### PLY-1 First try

1. A visitor opens the playground without an account and sees starting points, prices and code. The first one is an image: Gen-4 Image at 5 credits ($0.05), so a new person gets a result quickly and cheaply. Video starting points show their price.
2. They choose Run. A sign-up dialog opens, says the prompt is saved, and offers Log in for existing accounts. It is the console's sign-up: Google, Apple, or an email and a password of at least 12 characters. Sign-up links to the terms but doesn't ask anyone to accept them.
3. With an email, they enter the 8-digit code we send. It works for 10 minutes and can be pasted whole. The draft is saved to the account, so the same prompt, settings and inputs come back.
4. The terms open (PLY-2). Accepting them adds 100 trial credits.
5. The run starts. The finished result offers a second step: edit a sample video with Aleph 2.0, with its price shown.

| State | What happens |
| --- | --- |
| Sign-up abandoned | The draft stays in this browser. Coming back restores it |
| Email already has an account | Log in instead, or use another email |
| Password too short | How many characters it needs, and how many it has |
| Wrong code | Check the email and try again. The digits stay |
| Code expired | Send a new code, or use a different email. Earlier codes stop working |
| Confirmed on another device | The first device says "Your email is confirmed", with the draft's model and cost. Nothing runs until they choose Run |
| Account not created | Try again. The email, password and draft stay |
| Trial already used | Log in to the account that has it, or add credits. The page says why there is no second trial |
| Video costs more than the trial has left | Show the amount missing, then Add credits or a cheaper starting point |

### PLY-2 Accept terms and rules

The modal opens **once per person and version, before the first playground run, first key, first purchase or gift claim, whichever comes first.** Someone who already accepted never sees it here. The wording is in `legal.md`.

1. **Platform terms.** A short summary, including "Blocked requests can use credits", links to the full documents, and one unticked box. Agree and continue, or Not now. Until the box is ticked, "Check the box to continue" explains why the button is off.
2. **Model rules,** once per organization, only for models that have them.
3. **ID or age check,** only if a rule for the model or location requires it. It is off by default.
4. The run they asked for starts.

We record the person, organization, version and time. An owner or admin also accepts for the organization. Enterprise members don't see the standard terms, because their contract replaces them. They see who agreed, and accept only the usage rules. Permission to use a real person's face or voice is confirmed on every upload, not here.

| State | What happens |
| --- | --- |
| Not now | Back to the draft. Browsing, prices and code still work |
| Terms changed | The modal opens again with what changed first. It links to the changes and the earlier version, and says how to reject a change to the arbitration section by mail. See [Account-level states](#account-level-states) for what pauses |
| Terms not accepted in time | Four versions: organization, individual, prices changed, and autobilling changed. Each says what is paused, that existing keys keep working, and that files can be downloaded. Where the terms say so, it adds that using keys after the date counts as accepting |
| Only an admin can accept | Ask an admin. The request shows as sent, approved, declined or expired, and the admin gets an email and a console item |
| Check needed | Why, what is needed and who runs it, before any personal detail is asked for |
| Choose location, then a method | Country, then region if a rule depends on it. Both are lists with search. At least one method without a driver's license, where the law allows |
| Handed off, verified | A specialist provider does the check. We keep the result, date and rule, never the document or its number |
| Could not verify, expired, refused, unavailable here | Say what still works, offer another method or model, and support. Only the affected models are blocked. The model we offer instead has to work with what the draft already has. In the designs that is Gen-4.5, which needs only a prompt. Aleph 2.0 also needs a video |

No screen names a US state as requiring ID, because the legal review found none that does for a developer website. The example wording is "This model requires ID verification".

### PLY-3 Run a task

Choose a model or starting point, add the prompt and inputs, check the cost, run, review, then download, add to a project or share.

| State | What the person sees |
| --- | --- |
| Queued | Waiting for a free slot, how many runs the organization can have at once, the reserved credits, and Cancel run. It is not an error. The API calls this `THROTTLED` or `PENDING` |
| Running | Elapsed time, progress in words and a bar, the original beside it, Cancel run, and "You can leave this page while it runs" |
| Finished | Result, time, credits charged, code, and suggestions that fill in the prompt without running |
| Finished, shown as a still | The image without a player, labeled "Sample result, shown as a still." The working demo uses this where it has no video. The video player stays the main design |
| Canceled | The actual charge, and Run again |
| Prompt or input blocked | The rule it appears to break, the charge, Edit request and Read the policy |
| Result blocked | The result is not shown, and the credits come back. This refund is unconfirmed, see [Credits](#credits) |
| Failed | The credits returned, a likely cause, Edit request and Copy task ID |
| Failed, credits not back yet | That they should have come back, the task ID, and Contact support. Then the case number, and a message when the credits return |
| Model unavailable | No charge, and a suggested model that works with the same prompt |
| Missing, invalid or oversized input | The problem beside each field, before anything runs. Focus moves to the first one |
| Offline | The task keeps running. The page reconnects and says so |
| Result link expired | API links last 24 to 48 hours. The saved copy still plays in History, and the API needs a new run |

Aleph 2.0 clips are 2 to 30 seconds, and a charge covers at least 56 credits. Reusing a seed gives similar results, not identical ones.

### PLY-4 Turn a run into code

1. Code is visible before the first run and updates with every setting. Tabs: CLI, Python, TypeScript, JavaScript, cURL, Go, and More for Java, C# and Ruby, which are labeled HTTP examples. The choice is remembered and matches the docs.
2. Choose Create API key, then a project and environment.
3. The whole key is shown once, on as many lines as it needs, with Copy key. Copy code never includes the key.
4. The note says API calls use purchased, gifted or reward credits, not trial or daily free credits.

| State | What happens |
| --- | --- |
| Existing key | Pick it by name. Its value is never shown again |
| No permission to create keys | Ask an admin, with the same four request states |
| No SDK for the language | Plain HTTP, labeled as such |
| Copied | The button changes to a check and "Copied" for 1.4 seconds, and screen readers hear "Copied" |
| Couldn't copy | The button says "Couldn't copy" for 3 seconds, and screen readers hear "Couldn't copy. Select the text instead." |
| Couldn't copy the key | "We couldn't copy the key. Select it above and copy it yourself." The key stays on screen |
| No purchased credits | Add credits before calling the API, or copy the code anyway |
| Key dialog closed before copying | Ask first: "Close without copying?" The key can't be shown again |

Every copy button in the playground changes this way.

### PLY-5 Free allowance ends

The allowance and reset time are always visible. When it runs out, the prompt and settings stay in place while the person adds credits, and the run continues afterward.

States: some left, not enough for this run, used up, resets soon, trial expired, balance too low, a limit reached, adding credits, payment failed, and credits added. A member who can't buy sends a request to a billing admin, which shows as sent, approved, declined or expired. Enterprise shows the contract allowance and never a checkout.

The limits are different things, so each has its own message. The amounts by tier are in the product plan.

| Limit | What the person sees |
| --- | --- |
| Purchase over the 30-day limit | What the tier allows, how much they can buy now, when the full amount is back, and the purchase that moves them to the next tier. The new limit applies at once |
| 30-day purchase limit reached | When they can buy again, and Request a higher limit. Credits they have still work |
| Daily limit for one model | How many generations it made in the last 24 hours, when the next can run, and Choose another model. Free runs count too. The 24 hours are rolling, not a calendar day |
| Too many at once | Nothing to fix. The run is queued |
| Project or key monthly cap | The cap, when it resets, and who can raise it: an Owner, Admin or Billing admin |

### PLY-6 Import a creation

1. Choose a creation from the Runway app, or upload a file.
2. Create a new project with it, or add it to an existing one.
3. Review what comes across: file, prompt, model and settings.
4. If the model isn't on the API, choose a suggested replacement. It is never swapped silently.
5. Open it as a draft. Importing is free, and nothing is charged until Run.

A result can go the other way, to a project in the Runway app. Both directions copy the file and settings, never credits.

States: accounts not connected, empty library, rights not confirmed, **Enterprise warning** (work leaving an Enterprise workspace may lose its no-training protection, shown before the import), imports turned off by an admin, model not on the API, file expired, copying, partly copied, no permission for the project (the selection is kept), and finished (the items are drafts, so nothing has run).

**Disconnect** sits beside the page title, and under it on phones. It goes back to "Connect your Runway app account". Files already copied stay in this account, and nothing changes in the Runway app. Connecting again is one step, so it doesn't ask first. Focus moves to Connect.

The filters are the same at every size: All, Videos, Images, Workflows and Shared with me. On tablets and phones the row scrolls sideways, with a fade at the cut edge. The chosen filter has a fill and a border, as in History.

### PLY-7 Share

1. Choose Share on a finished result.
2. Give it a title and, if they want, a description for screen readers. The description is marked optional. Both start empty, and neither is ever filled from the prompt while "Show my prompt" is off. The dialog says that anyone with the link can see it, with the name of the person sharing, and that search engines won't list it. To show work only to the organization, add it to a project instead.
3. Choose whether to show the prompt and the input video. Both are off by default, because inputs may show real people or private work. Confirm the rights to share.
4. Choose Create link, then copy the link. We save a copy of the result, because API links expire within 48 hours, and say so. The same step says: "You can turn the link off at any time. That doesn't remove copies other people saved, and Runway may keep content that was public."

Viewers need no account. The page shows "Made with AI", the model name and Report. Visitors see the same sidebar with nothing selected, because Shared is the signed-in person's own list. A creation without a video shows the still, without a player. **Remix** copies the visible settings into the viewer's own draft, and uses their own credits.

**Creating the link.** The dialog never leaves anyone stuck, and it never leaves them unsure whether something is public:

| Moment | What happens | Screen readers |
| --- | --- | --- |
| Create link is off | It stays in the tab order (`aria-disabled`) and points to the reason beside it (`aria-describedby`). The reason is "Check the rights box to create the link." or, for a comparison with one result, "A comparison needs two or more results." If both apply, the second one shows first | The two or more results message is announced politely when it appears. Pressing the button while it is off repeats the reason |
| Creating link | The button says "Creating link", keeps focus and ignores more presses. The form can't be changed. Cancel, Close and Escape still work. If they are used, the server throws the link away, even if it was already made | "Creating link", politely |
| Link ready | The step changes to "Your link is ready". It has Copy link, Preview page and Done, plus Close. Done and Close leave the link on | Focus moves to the new title, so it is read once |
| Link not created | "We couldn't create the link. Nothing is public." Everything they entered stays, and the button says Try again | Announced at once. Focus stays on the button |
| No answer after 30 seconds | "We don't know if the link was created. Try again, and you'll still get only one link." Every try sends the same request ID, so it can't make a second link. Cancel throws away any link that was made | Announced at once. Focus stays on the button |
| Link couldn't be copied | "We couldn't copy the link. Select it above and copy it yourself." stays under the link until a copy works. The button itself follows the usual copy states | Announced at once. Focus stays on Copy link, and the link is a read-only field that can be reached and selected |

At 768 px and wider the dialog is 640 px wide. If it is taller than the window, the form scrolls, and the title and buttons stay in view. On phones it fills the screen the same way. When the page is zoomed so far that the fixed parts would cover the form, everything scrolls together. The step after creating a gift link has the same Done button and shows the link too.

States: link created, prompt hidden, sharing turned off by the organization, sharing stopped, under review, and creator's account closed.

**Share a comparison.** Share on finished comparison results opens the same dialog, with these differences:

- The person chooses which finished results to show. It takes two or more. With one left, Create link is off and the dialog offers to "share Gen-4.5 by itself".
- They can mark one result as their pick. The page then shows "Maya's pick" beside it.
- A model that failed or hasn't finished is never on the public page. Only the person sharing is told: "Seedance 2.6 isn't included because it didn't finish."
- The prompt is off by default, and the rights box is required, as for one result.
- One description covers the whole comparison, and it is optional. On the public page it describes the group of videos. If it was left empty, the group is called "AI-generated videos".
- Each video also has its own name, from its place and its model: "Video 1 of 2, Gen-4.5" and "Video 2 of 2, Kling 4.0". The place comes first, so two videos never read the same, even from the same model. Their sound buttons follow the same rule: "Sound, video 1, Gen-4.5".
- Prices and run times are always on the public page, so the link-ready step lists them with everything else that is visible: "2 videos, title, models, prices and run times, prompt, your pick, your name".

The public page plays the results in sync. Each has its model, price, time and its own sound button. **Compare these models** takes the place of Remix. It opens Compare with the same models, and with the prompt if it is shown. If it isn't, the visitor writes their own. It uses the visitor's credits, and they see the price before they run it: 139 credits for the two models in the designs.

On phones, the play control stays at the top and the actions stay at the bottom. When the screen is short, or the page is zoomed to 400%, both scroll with the page instead, so they never cover the results.

**Taken down.** Visitors see a neutral page with no image, name or reason. The creator sees more:

| State | What the creator sees |
| --- | --- |
| Under review | That someone reported it, that it is hidden during the check, and that the decision and how to appeal come by email |
| Taken down | Which creation, the rule it broke, whether a person or an automated system decided, and Appeal. The result stays in History |
| Appeal form | "Appeal this decision", with one field: "Why is this a mistake?" It says that someone who wasn't part of the first decision reviews it. Sending it empty shows "Tell us why this is a mistake." |
| Appeal received (POL-3) | A case number, and that the page stays down during the review. No promised date |
| Restored | The link works again, with the same address |
| Stays removed | The reason, and any further options |
| Taken down after a copyright claim | What was claimed, who claimed it, and Send a counter-notice. There is no appeal, because the claim isn't Runway's decision |
| Counter-notice form | Contact details, the two statements the law requires, and a typed signature. The court statement has two versions: one for a US address, and one for an address elsewhere. Before sending, it says that the person who made the claim gets a copy with these contact details |
| Counter-notice sent | "Under US law, we restore the page 10 to 14 business days after we get your counter-notice, unless the person who made the claim tells us they've gone to court." |
| Counter-notice result | "Update on your counter-notice": restored, or still removed because "The person who made the claim told us they've gone to court. You may want to get legal advice." |

The legal thread supplies the statements and signature wording. The form isn't final until a lawyer has read it.

### PLY-8 Gift credits

1. The sender opens Gift credits from the Share menu, the Gifts page, or Billing in the console. They choose an amount from their **purchased** credits, add a note if they want, and create a link. They share the link themselves. The credits are held, so the header balance drops right away.
2. The recipient opens `/gift/{code}`. The page says who sent it, the amount, the claim date, that "Nina can take the gift back until you claim it. After that, these credits never expire.", and that the sender may earn credits, with links to the terms. In the designs Nina Rivera is the sender and Maya Chen claims.
3. They sign up or log in.
4. They accept the terms, unless they already have.
5. They claim. The credits join their balance and work with the API.
6. The sender sees that the gift was claimed and the reward is pending. It is released after the recipient's first purchase clears. The sender is never told who claimed it or what they bought.

| Rule | Example in the designs (illustrative) |
| --- | --- |
| Gift | 500 credits ($5.00) |
| 100 to 10,000 credits in one gift, and never more than the purchased credits left. This limit is our assumption | "Enter 100 credits or more." "Enter 10,000 credits or fewer." "You can gift up to 1,716 credits." |
| Claim within 30 days, or it returns to the sender | Sent December 29, 2026, claim by January 28, 2027 |
| A claimed gift never expires | |
| Reward | 250 credits, up to 1,000 a month |
| A reward is labeled promotional and expires after 12 months | "Use by January 5, 2028" |

Wording: "Can't be exchanged for cash, except where the law requires it." Developers can't gift, because they can't spend the organization's money. Paying the reward at sign-up alone would let one person farm it with extra accounts. Runway's app referral program also [waits for both people to be on a paid plan](https://help.runwayml.com/hc/en-us/articles/45681304402707-How-do-I-use-referral-codes).

States: ready to send, too few credits, over the limit for one gift, more than they can gift, no purchased credits, held, sent, claimed, taken back before a claim, claimed just before it was taken back, unclaimed and returned, already claimed, own gift, new customer (gets the gift and the trial credits), existing customer (gets the gift, but no reward is earned), reward pending, released, sender's organization closed (the gift can still be claimed until its date, and no reward is paid), monthly cap reached, and gifts turned off by an admin.

**Gifts page.** `/playground/gifts` lists the gifts a person has sent, with the note, the date, and whether each is not claimed, claimed, returned or taken back. It opens from Gifts in the account menu and from gifts and rewards in Billing. It isn't in the sidebar, so nothing there is selected. The filters are All, Not claimed, Claimed and Returned, and Returned includes gifts taken back. It never shows who claimed a gift. Only a gift nobody has claimed has a row menu: Copy link and Take back gift. The menu button is named with its gift and date: "More actions for 500 credits gift, December 29". States: empty, loading and couldn't load.

**Take back a gift.** This asks first. The link stops working right away and all the credits return. The link can't be turned back on, but the person can make a new gift. If someone claims it at the same moment, the claim wins and the sender sees "Someone just claimed this gift".

**When credits move.** Creating, taking back and claiming follow the same rules as "Creating the link" in PLY-7. The button that was pressed says what is happening, keeps focus and ignores more presses, and the fields are locked. Every try sends the same request ID, so credits never move twice. "Creating link", "Taking back gift" and "Claiming gift" are announced politely, and a failure at once, with focus still on the button. Every message says where the credits are.

| Step | While it works | It failed | No answer after 30 seconds |
| --- | --- | --- | --- |
| Create a gift | "If you cancel now, your 500 credits stay in your balance." Cancel, Close and Escape cancel the gift, even if it was already made | "We couldn't create the gift. Your 500 credits are still in your balance." Cancel or Try again | "We don't know if the gift was created. If it was, it holds your 500 credits. Try again, and you'll still make only one gift." Cancel returns any credits it holds |
| Take back a gift | "You can close this. We'll keep going, and Gifts shows the result." Taking back can't be canceled, so the other button is Close | "We couldn't take the gift back. Its link still works, and the gift still holds the 500 credits." Keep gift or Try again | "We don't know if the gift was taken back. The 500 credits are in your balance or still held by the gift. Try again, or check Gifts." |
| Claim a gift | "If you leave this page, we'll keep going. Your balance shows the result." | "We couldn't claim the gift. The 500 credits are still waiting for you." Try again | "We don't know if you claimed the gift. The 500 credits are in your balance or still waiting. Try again, and you'll get them only once." See balance or Try again |

When a step works, focus moves to the new title, such as "Your 500 credits are back". Once a gift is taken back its menu is gone, so closing that dialog moves focus to the gift's name in the list. If the chosen filter no longer shows that gift, focus goes to the filter.

**Pages, not dialogs.** These have the site header and no Done button: "You earned 250 credits", which opens from the email, and everything at `/gift/{code}`, which is "500 credits added", "You sent this gift", "This gift isn't available" and "You can still claim this gift". "Buy credits to send a gift" is a dialog, and Not now closes it.

**Refunds and disputes.** If the purchase behind a gift is refunded or disputed:

| Gift | What happens |
| --- | --- |
| Not claimed | The gift is canceled and its link stops working |
| Claimed | The credits come out of the sender's purchased credits. The person who claimed the gift keeps it |
| Claimed, and the sender has fewer purchased credits than the gift | We take the purchased credits that are left. We never charge the sender's card for the rest. Support emails them, with a case number |

The sender reads this before creating the link: "If the payment behind a gift is refunded or disputed, we cancel the gift. If someone has claimed it, we take the credits from your purchased credits." We never take credits that the sender got as a gift, or trial, daily or reward credits. The full rule, including too few purchased credits, belongs in the gift terms, which the dialog links to. This whole section is our assumption, and a lawyer has to confirm it.

### PLY-9 Report a shared creation

Report works without an account and starts with a reason. The person who shared the page never sees the reporter's name, except on a copyright claim, which says so first.

| Reason | What it asks for | What happens to the page |
| --- | --- | --- |
| An intimate image of me or someone else | Name, email or phone, a statement of good faith and a typed signature | Hidden as soon as it is sent, even if something is missing. The form then asks for what is missing |
| A child's safety | What they saw, and an optional email. It says not to save or send images, and to contact emergency services if a child is in danger | Hidden as soon as it is sent |
| It uses my copyrighted work | The work, where to see it, contact details, two statements and a typed signature | Taken down once the claim is complete |
| Something else | What they saw, and an optional email | Stays up until a decision |

The reporter gets a case number. The result is kept or removed, both sides are told, and the creator can appeal (PLY-7).

| State | What the reporter sees |
| --- | --- |
| Received | The case number and what happens next. An email with the decision comes only if they gave an address |
| Removed | That the page was taken down |
| Declined | That the page stays up, why, and Ask for another review |
| Another review requested | The same case number, marked as under review again |
| Result of that review | Removed, or stays up. This is the last step |

Someone without an account opens these pages from the link in their email.

**Filling in the forms.** These rules cover reports, claims, appeals and counter-notices.

- No reason is chosen when the form opens. Continue is always on. Pressing it with nothing chosen shows "Choose a reason." and moves focus to the first reason.
- Pressing Send with a problem shows a message under each field and moves focus to the first one: "Tell us what you saw." for an empty description, "Enter your email address." for a missing required email, and "Enter a full email address, like name@example.com." for a wrong one. An optional email can be empty, but not wrong. Other empty required fields say what to enter in the same way.
- An intimate image request is the exception. It is always sent and the page is hidden, and then the form asks for what is missing.
- The browser can fill in the name, email, phone, address and country (`autocomplete`). It never fills in the signature.
- Send claim and Send counter-notice are off until the person signs and checks both boxes. They stay in the tab order and point to the reason, like Create link.
- In a counter-notice, the court statement depends on the country. When a new country changes the statement, its box is cleared and this is shown and announced politely: "The court statement changed with your country. Read it and check the box again." If the statement stays the same, so does the box.
- On phones a form fills the screen. The title, Close and the buttons stay in view and the form scrolls. When the page is zoomed so far that the fixed parts would cover the form, everything scrolls together.

**Sending.** The button says "Sending report" (or claim, request, appeal or counter-notice), keeps focus and ignores more presses. The fields are off, and Close takes the place of Back until there is an answer. After a failure or no answer, both are there. This is announced politely, and a failure at once. What they entered always stays, and every try sends the same request ID, so it counts once.

| Form | It failed | No answer after 30 seconds |
| --- | --- | --- |
| Intimate image, or a child's safety | "We couldn't send your report, so the page isn't hidden yet." | "We don't know if we got your report, so the page may not be hidden yet. Try again, and we'll count it once." |
| Something else | "We couldn't send your report. The page is still up." | "We don't know if we got your report. The page is still up. Try again, and we'll count it once." |
| Copyright claim | "We couldn't send your claim. The page is still up." | "We don't know if we got your claim. Try again, and we'll count it once." |
| Appeal or counter-notice | "We couldn't send your appeal. The page is still down." | "We don't know if we got your appeal. The page is still down. Try again, and we'll count it once." |

The intimate image form says "request" instead of "report", and a counter-notice says "counter-notice" instead of "appeal". When it is sent, focus moves to the new title, such as "We received your report". The child's safety form keeps the line about emergency services in all of these states.

**Pages, not dialogs.** "We removed your shared page", "Your page is back", "Someone claimed copyright", "Update on your counter-notice" and "This page isn't available" are pages, so they have the site header and no Done button.

### PLY-10 Compare models

Choose two to four models for one prompt, see the total cost, run, play results in sync, and keep one. The designs compare three: 60, 79 and 160 credits, 299 in total. Each column has its own settings, price, time, state and sound button, so one failure doesn't hide the others. All start muted. One control plays them together, labeled "Play in sync". The chosen result leads to its code or a [Model Router](https://docs.dev.runwayml.com/changelog/) config.

On phones, Input, Results and Code are tabs, and the shared play control stays at the bottom. At 320 px, or when the words are too long for one row, Keep this one moves to its own row under the name, and the play label sits above its track. The designs show this in French, and choosing models in Japanese. When a translated balance doesn't fit beside the logo, it shortens to the word for balance and the number.

| State | What people see |
| --- | --- |
| Choosing | Each model with its price, the total, and what will be left. Two to four models, and any can be removed |
| Different inputs | Which model needs a video, and that the others use only the prompt. The run can go ahead without it: "Run 2 without Aleph 2.0", 139 credits |
| Not enough credits | The total against the balance. Add credits, or run the ones the balance covers: "Run 2 without Seedance 2.6". Nothing is dropped without asking |
| Running | One finished, one at 64% and one waiting. Finished results can be kept right away. The whole 299 credits are held, so the header shows 1,917 |
| Finished, one failed | The failed model isn't charged, so its 160 credits return and the header shows 2,077. It can be tried again alone |
| One kept | The code follows the kept result |
| Shared | The finished results on one public page. See PLY-7 |

| Action in Compare | Focus | What is announced |
| --- | --- | --- |
| Keep this one | Stays on the button, which now says Kept | "Kept Kling 4.0. The code now uses it." |
| Kept | Stays on the button, which says Keep this one again | "No result kept. The code uses Gen-4.5, the first in your list." |
| Remove | The next model's Remove button, or Add a model if there is none | "Removed Kling 4.0. 2 of 4 models." |
| Try again | The heading of that model's result, because the button is gone | "Running Seedance 2.6. This uses 160 credits." |
| A model finishes or fails | Doesn't move | "Kling 4.0 finished. 2 of 3 done." or "Seedance 2.6 didn't respond. You weren't charged for it." |

With several runs at once, the 25% steps are not announced. Only a finish or a failure is, by name.

### PLY-11 Manage what I have shared

`/playground/shared` lists every link the person has made: its title, what it shows, when it was shared and whether it is on. They can filter by On, Off and Under review, search, open one, change what it shows, or turn it off. Turning a link back on keeps its address.

Each row has a menu: Open page, Copy link, Change what it shows, and Turn off link. Changing what a page shows uses the same choices as sharing, and the page updates right away at the same address. If the change can't be saved, the page stays as it was and the edits are kept.

If the change shows the prompt or input video for the first time, the rights box comes back unticked, and Save changes stays off until it is ticked: "Your input video wasn't on this page before. Confirm your rights to save." The same happens when a result is added to a shared comparison, because the person hasn't confirmed their rights to that one yet.

A shared comparison is one row. Its thumbnail shows two of the results, and its line counts them: "Shows 2 videos, title, models, prompt".

Turning one link off asks first, and says that copies other people saved and content Runway may keep are not removed.

**Links from people who left** the organization are in their own group, "From people who left Northlight". Only owners and admins see it. They can turn off a link that is on. They can turn it back on only if it was on when the person left. If the person had turned it off, it stays off. They can't change what a page shows. In the designs, Leo Park is the person who left.

**Turn all off** asks first. It names each link that is on, says the pages stop working for everyone right away, and the button gives the count: "Turn off 2 links". It covers only the person's own links. Owners and admins also read "Links from people who left Northlight stay on.", and only when there are some. Nobody else sees that line.

| Row | What it says |
| --- | --- |
| On | Anyone with the link |
| Off | Link doesn't work |
| Under review | Hidden while we check it |
| Taken down | See why, or appeal. After a copyright claim it says "See the copyright claim", because a claim has no appeal. Once an answer is sent, it says "Appeal received" or "Counter-notice sent" |

States: none shared, loading, couldn't load, signed out, row menu open, change what it shows, change not saved, turn one off, turned off, turn back on, shared by someone who left, and turned off by the person before they left.

### History

`/playground/history` lists the person's playground runs in the current project, grouped by day. Each row has the result, title, model, time, state and credits. A row opens the run with its prompt, settings and code. This page has no flow ID of its own, because PLY-3 and PLY-4 both lead to it.

- Filters: All, Images, Videos and Didn't finish. Search covers titles and prompts.
- Runs that gave credits back say so: "Not released, 84 credits back".
- The list scrolls inside the rounded surface.

| State | What the person sees |
| --- | --- |
| Empty | What gets saved here, and Create something |
| Loading | Placeholder rows in the shape of the list |
| Couldn't load | That the runs are safe and anything running keeps going, with API status and Try again |
| Nothing matches | The search or filter, and a way to clear it |
| Signed out | Log in or Sign up. The starting points still open without an account |

## Account-level states

These come from the organization, not from one run. The playground uses the console's banner component, order and wording, and shows one banner at a time. The console order is in `api-console.md`. The prompt, inputs and settings stay in place in every state, and past results stay visible unless the table says otherwise.

| State | What the person sees | What still works | Where the link goes |
| --- | --- | --- | --- |
| Organization suspended | A full page instead of the workspace: what happened, the rule, the date, and whether a person or an automated system decided. If we can't share the reason, it says only that activity may break the Usage Policy | Viewing past results and prices. No runs, sharing or gifts | Appeal, in the console. Developers see who can appeal |
| API outage | Banner with the affected models and the last update. Run is off only for those models | Everything else, including editing the draft. Running tasks keep going and update when service returns | The status page |
| Model restricted | Banner naming the model. It stays in the model picker, marked Restricted, and can't be chosen | Every other model | The restricted model appeal, in the console |
| Project spend cap reached | Banner, and beside Run: "This project has reached its spend cap for the month", with the reset date | Runs paid from free credits, code, history, and other projects | Limits, in the console. Someone who can't change it sees who can |
| Model retired | Before the date: a banner with the date and the suggested replacement. After it: the model leaves the picker | Old results open and play. Run again offers the replacement and shows its price. Nothing is swapped silently | The migration guide in the docs |
| Terms changed | Banner before the date. After it: the terms open when someone presses Run | Existing keys, and autobilling unless the change affects prices or autobilling. Then autobilling pauses until an Owner or Admin accepts, and the banner says calls stop when the balance runs out. The modal says that, under the terms, using keys after the date counts as accepting. Runs, new keys, purchases and gift claims pause for that person, or for everyone if nobody has accepted for the organization | The terms modal (PLY-2). Enterprise never sees this |

- **Suspension** is announced to screen readers at once. The others are announced politely.
- **Spend cap:** runs paid from trial or daily credits don't count toward it, because a cap protects the balance the API can spend. Purchased, gifted and reward credits all count. Free runs still count toward the daily generation limit, so that limit can stop them. This is our proposal.
- **Phones:** the banner is one or two lines above the tabs, with its link. The suspension page fills the surface.

## Starting points

Each comes from something Runway publishes, shows its result, price and required inputs, and fills in the input without running.

| Starting point | Model or recipe |
| --- | --- |
| Create a still | Gen-4 Image |
| Swap an object | Aleph 2.0 |
| Change over time | Aleph 2.0 |
| Turn text into a shot | Gen-4.5 |
| Animate a still | Gen-4 Turbo |
| Localize an ad | Ad Localization recipe |

The stills in the designs are frames from Runway's own Aleph 2.0 demo, used as placeholders.

## Accessibility and motion

- No action depends on hover. On touch layouts, controls that desktop reveals on hover are always visible, pressed states replace hover, and targets are at least 44 px.
- With reduced motion, results don't autoplay, the spinner stops, the progress bar grows in steps of 25%, drawers and dialogs appear without sliding, and copy buttons change at once.
- Otherwise, a copy button's old label shrinks and fades as the new one takes its place (`popLayout`, a 0.22 second spring).
- State is given in words as well as color.
- The chosen filter on History, Shared and Gifts has a border of at least 3:1 as well as its fill (3.66:1 in light, 6.42:1 in dark). It is also marked as pressed for screen readers. Choosing a filter keeps focus on it and announces the result politely, such as "Claimed, 2 gifts" or "No gifts".
- Focus moves only because of something the person just did. Pressing Run with a problem moves it to the first invalid field. A run that is queued, starts, finishes or fails later is announced and never moves focus. Queued says "Queued. Waiting for a free slot. 84 credits reserved."
- Every result, image or video, has a text description that starts as its prompt. That is only for the person's own view. A shared page uses the description written in the share dialog, or "AI-generated video" or "AI-generated image" if it was left empty. A shared comparison names each video by its place and model. So a hidden prompt never shows up there.
- Dialogs trap focus and return it to the button that opened them. A form starts on its first field, Save your key starts on Copy key, and any other dialog starts on its title. Every dialog has a visible way to close it at every size. Escape closes them, except while a payment is processing.
- Compared results share one play control, and each has its own mute.
- In Compare, a button's accessible name starts with the words on screen and then names the model: "Keep this one, Kling 4.0", "Sound, Kling 4.0", "Remove Kling 4.0". Each result's text description names its model too, so two results never read the same.
- The unplayed part of a video track is at least 3:1 against both the played part and the page, in dark and light (`--color-media-track`).
- At 320 px wide, the balance moves into the menu and nothing scrolls sideways.

## Localization

Launch languages follow the platform: English, Japanese, Korean, French and Brazilian Portuguese. The interface, dates, reset times and link preview labels are translated. Prompts, file names, code and API values stay as written. Prices stay in US dollars, because Runway bills in dollars. Labels can grow by 40% without being cut, so buttons wrap to a second row before text shrinks. Japanese lines break between phrases, never inside a word.

## Shared page metadata and preview images

| Field | Shared creation | Gift |
| --- | --- | --- |
| URL | `/share/{id}`, with a random ID | `/gift/{code}` |
| Title | Creation title, then "Made with Runway Dev" | "You've been sent 500 Runway developer credits" |
| Description | Model and output type. The prompt only if the owner shared it | Claim date and what credits do |
| Image | 1200 × 630. Still, title, model and "Made with AI", with 64 px kept clear at the edges | The amount. Never the recipient's name |
| Video | Muted preview of up to 6 seconds, with the image as a fallback | None |
| Indexing | `noindex` for link-only pages. Nothing is listed yet. If public listing is added, those pages use `VideoObject` or `ImageObject` | Always `noindex` |
| Removed or expired | General Runway Dev image. The page returns 410. Previews cached by other services may remain | The same |

Preview images for shared creations come from `createShareHandler` in the card art system, at `/og/share/{id}`. Anything private, off, removed or under review gets a neutral image. It never shows the prompt or the creator's name. A comparison names each model shown and uses two of its stills. It never names a model that was left out. While the prompt is hidden, the title, description and image text never come from it. An untitled creation uses the model name. The page itself does show the name, and the share dialog says so.

## Measurement

Track the share of new accounts that reach a first result, the time it takes, code copies, first API call after a playground run, free-to-paid conversion, comparison choices, share-to-remix rate, gift claims, and free credit cost per new customer. Never send prompts or media to analytics.

## Open questions

- **Legal:** whether gifts count as stored value, the reward terms, what happens to a gift after a refund or dispute, and which models need a check.
- **Runway:** whether a refused result gives its credits back, since its own pages differ, and how the signed-in playground behaves today.
- **Product:** the allowance, gift limits and reward amounts are illustrative and need testing.
