// The playground, console and sign-up, as search engines, link previews and
// assistants read them. Both apps use this: the platform for each page's tags,
// and the docs for the Markdown, llms.txt and sitemap.

import { MODELS } from "../sim/request";
import { TRIAL_CREDITS } from "../sim/store";
import { TIERS } from "../sim/tiers";
import { artOf } from "./art";
import { dollars, number } from "./format";
import { ROUTES } from "./links";
import { type Lang, localPath } from "./locales";
import { page, versionsOf } from "./page";

const MODEL_ROWS = [
  { model: MODELS.gen4_image, id: "gen4_image", price: "5 an image at 720p" },
  { model: MODELS["gen4.5"], id: "gen4.5", price: "12 a second" },
  { model: MODELS.aleph2, id: "aleph2", price: "28 a second, 56 at least" },
];

const TIER_ROWS = (start: string) =>
  TIERS.map(({ tier, from, atOnce, daily, monthly }) => {
    const range = ([low, high]: readonly [number, number]) =>
      low === high ? number(low) : `${number(low)} to ${number(high)}`;
    const cells = [
      tier,
      from ? dollars(from, "en", 0) : start,
      range(atOnce),
      range(daily),
      dollars(monthly, "en", 0),
    ];
    return `| ${cells.join(" | ")} |`;
  }).join("\n");

const PLAYGROUND_ART = {
  file: "playground",
  alt: {
    en: "Try every model in one place. Playground. Runway Dev",
    ja: "すべてのモデルを一か所で試す. プレイグラウンド. Runway Dev",
    ko: "모든 모델을 한곳에서 사용해 보기. 플레이그라운드. Runway Dev",
    fr: "Essayez tous les modèles au même endroit. Playground. Runway Dev",
    "pt-br": "Teste todos os modelos em um só lugar. Playground. Runway Dev",
  },
};
const CONSOLE_ART = {
  file: "console",
  alt: {
    en: "Keys, usage and billing. Console. Runway Dev",
    ja: "APIキー、使用量、お支払い. コンソール. Runway Dev",
    ko: "API 키, 사용량 및 결제. 콘솔. Runway Dev",
    fr: "Clés, consommation et facturation. Console. Runway Dev",
    "pt-br": "Chaves, uso e cobrança. Console. Runway Dev",
  },
};

export const PLATFORM_PAGES = [
  ...page({
    path: ROUTES.signUp,
    title: "Create your account",
    summary:
      "Create an account and name your first project, which holds its own keys, usage and settings.",
    description: "Create a sample account for this demo.",
    art: artOf("guides-setup", "Create your account. Guide. Runway Dev"),
    related: [ROUTES.credits, ROUTES.keys, ROUTES.quickstart],
    body: (t, linked) => `
${t("An account needs an email address and one project. A project holds its own API keys, usage and settings.")}

1. ${t("Continue with Google or Apple, or use an email address and password.")}
2. ${t("If you used email, enter the 8-digit code. It works for 10 minutes.")}
3. ${t("Name your first project. You can rename it later.")}

${t("You review the API terms before your first run, key or purchase, not when you sign up.")}

${t("This demo fills in sample details and never accepts real ones.")}

${linked("Next: [add credits], then [create an API key].", ROUTES.credits, ROUTES.keys)}
`,
  }),
  ...page({
    path: ROUTES.credits,
    title: "Billing",
    summary:
      "Credits pay for API calls. One credit costs $0.01 and the smallest purchase is $10.",
    description: "Add simulated credits with a sample card.",
    art: CONSOLE_ART,
    related: [ROUTES.keys, ROUTES.quickstart],
    body: (t, linked) => `
${t("One credit costs $0.01. The smallest purchase is $10, which buys 1,000 credits. An API call fails until the account has paid credits, even with a valid key.")}

| ${[t("Model"), t("Model ID"), t("Endpoint"), t("Credits")].join(" | ")} |
| --- | --- | --- | --- |
${MODEL_ROWS.map(
  ({ model, id, price }) =>
    `| ${model.name} | \`${id}\` | \`POST /v1/${model.endpoint}\` | ${t(price)} |`,
).join("\n")}

${t("Free playground credits do not work with the API.")}

${t("The payment form in this demo uses sample cards and charges nothing.")}

${linked("Next: [create an API key].", ROUTES.keys)}
`,
  }),
  ...page({
    path: ROUTES.keys,
    title: "API keys",
    summary:
      "Create, check and disable API keys. You see each full key once, when you create it.",
    description: "Create a sample API key and check that it works.",
    art: artOf("guides-api-keys", "API keys. Guide. Runway Dev"),
    related: [ROUTES.credits, ROUTES.quickstart],
    body: (t, linked, colon) => `
${t("You see the full key once, when you create it. Save it in a password manager, then store it on your server as `RUNWAYML_API_SECRET`.")}

- **${t("Environment")}${colon}** ${t("each key works in one of development, staging or production.")}
- **${t("Expiry")}${colon}** ${t("never, 30, 60 or 90 days, or a date you pick.")}
- **${t("Disabling")}${colon}** ${t("this is final. Create a new key instead.")}

${t("A request with a missing, mistyped or disabled key returns `401 Unauthorized`.")}

${t("Environments and expiry dates are proposals in this concept. The keys here are samples and cannot sign in to Runway.")}

${linked("Next: [make your first video].", ROUTES.quickstart)}
`,
  }),
  ...page({
    path: ROUTES.playground,
    title: "Playground",
    summary:
      "Try a prompt, see its price and copy the same request as code. No key needed.",
    description:
      "Try a prompt, see its price and copy the request as code. Runs are simulated.",
    art: PLAYGROUND_ART,
    related: [ROUTES.quickstart, ROUTES.credits],
    body: (t, linked) => `
${t("The playground runs a prompt without a key or code. It shows the price before you run, then gives you the same request for the command line, Python, TypeScript, JavaScript, Go and cURL.")}

${t("It has four starting points:")}

- ${t("**Create a still** makes an image with Gen-4 Image, for {count} credits.", { count: `${MODELS.gen4_image.credits}` })}
- ${t("**Swap an object** edits a clip with Aleph 2.0, for {count} credits a second.", { count: `${MODELS.aleph2.creditsPerSecond}` })}
- ${t("**Change over time** edits a clip with Aleph 2.0, for {count} credits a second.", { count: `${MODELS.aleph2.creditsPerSecond}` })}
- ${t("**Turn text into a shot** makes a video with Gen-4.5, for {count} credits a second.", { count: `${MODELS["gen4.5"].creditsPerSecond}` })}

${t("A new account gets {count} trial credits. That amount is a proposal in this concept, not a Runway offer. Trial credits work only here, not with the API.", { count: `${TRIAL_CREDITS}` })}

${t("Runs in this demo are simulated and return sample results.")}

${linked("Next: [make the same call from code].", ROUTES.quickstart)}
`,
  }),
  ...page({
    path: ROUTES.compare,
    title: "Compare models",
    summary:
      "Run one prompt on two to four video models, see the total price first and keep the result you prefer.",
    description:
      "Run one prompt on up to four video models. Runs are simulated.",
    art: PLAYGROUND_ART,
    related: [ROUTES.playground, ROUTES.credits],
    body: (t, linked) => `
${t("Write one prompt and choose two to four models. The total price shows before you run. Then keep one result to get its code.")}

${t("A model that fails costs nothing, and the other results are safe.")}

${t("Runs in this demo are simulated and return sample results.")}

${linked("Next: [make the same call from code].", ROUTES.quickstart)}
`,
  }),
  ...page({
    path: ROUTES.console,
    title: "Project home",
    summary:
      "What a project needs next, what it used in the last 30 days, and how well its requests are doing.",
    description: "A project's setup steps, credits and request health.",
    art: CONSOLE_ART,
    related: [ROUTES.keys, ROUTES.usage, ROUTES.requests],
    body: (t, linked) => `
${t("A new project lists the steps before its first API request: create a project, create an API key, add credits, then send a request.")}

${t("After the first request, the page shows:")}

- ${t("Keys that expire within 14 days, and keys that expired in the last 30.")}
- ${t("Credits for the last 30 days, by key.")}
- ${t("The share of requests that worked in the last 24 hours, the typical time to a result, and what is running now.")}

${t("A notice appears when credits will last a week or less at your current pace.")}

${t("Choose Show sample activity in the account menu to fill this demo with an example account.")}

${linked("See [usage] and [requests].", ROUTES.usage, ROUTES.requests)}
`,
  }),
  ...page({
    path: ROUTES.usage,
    title: "Usage",
    summary:
      "Credits by day, API key, model and tag, as a chart, a table or a CSV file.",
    description: "See which keys, models and tags used your credits.",
    art: CONSOLE_ART,
    related: [ROUTES.requests, ROUTES.credits, ROUTES.keys],
    body: (t, linked) => `
${t("Credits update hourly. Refunded tasks are left out. One credit costs $0.01.")}

${t("Filter by dates, environment, key, model or tag. The address keeps the filters, so you can share the same view.")}

- ${t("The chart stacks each day's credits by key. View as table shows the same numbers.")}
- ${t("Choose a key to see its credits by model.")}
- ${t("Download CSV gives one row for each day, key, model and tag. It adds up to the total on the page.")}

${t("A disabled key keeps its past usage. The usage in this demo is made up.")}

${linked("To see single calls, open [requests].", ROUTES.requests)}
`,
  }),
  ...page({
    path: ROUTES.performance,
    title: "Performance",
    summary:
      "How long each model's requests take, how long they wait, and how many run at once.",
    description: "See how long requests take in a sample account, and why.",
    art: CONSOLE_ART,
    related: [ROUTES.requests, ROUTES.limits, ROUTES.usage],
    body: (t, linked) => `
${t("Choose a time, a model and a key. Models are never mixed, because each one takes a different time.")}

- **${t("Typical time to result")}.** ${t("Half of the requests were faster and half were slower. It needs at least five requests.")}
- **${t("Waiting in the queue")}.** ${t("When this grows, more requests are sent than the account's limit can run at once. They still finish.")}
- **${t("Making the video")}.** ${t("When this grows, Runway is slower than usual.")}
- **${t("Successful")}.** ${t("Prompts that were refused aren't counted.")}

${t("With fewer than 20 requests, the page lists each one. View as table shows the numbers in the charts.")}

${t("The times in this demo are made up.")}

${linked("To raise what can run at once, see [Limits].", ROUTES.limits)}
`,
  }),
  ...page({
    path: ROUTES.requests,
    title: "Requests",
    summary:
      "Every request from the last 30 days, with its status, time, cost and what to do when it fails.",
    description: "Find a request, and see why it failed and what it cost.",
    art: CONSOLE_ART,
    related: [ROUTES.usage, ROUTES.playground],
    body: (t, linked) => `
${t("New requests appear as they arrive. Search by request ID, or filter by status, key or model.")}

| ${[t("Status"), t("What it means"), t("Credits")].join(" | ")} |
| --- | --- | --- |
| ${t("Running")} | ${t("The model is working on it.")} | ${t("Shows what it costs if it finishes.")} |
| ${t("Queued")} | ${t("Your account is at its limit for this model. It starts by itself.")} | ${t("Shows what it costs if it finishes.")} |
| ${t("Succeeded")} | ${t("The result is ready.")} | ${t("Charged.")} |
| ${t("Failed")} | ${t("The model had a problem, or the account was out of credits.")} | ${t("Returned, or never charged.")} |
| ${t("Refused")} | ${t("The input or the output appears to break the Usage Policy.")} | ${t("Charged for a refused input. Returned for a refused output.")} |
| ${t("Canceled")} | ${t("Someone canceled it.")} | ${t("Charged if the model had started.")} |

${t("What you sent stays hidden until you choose Show, because it can include personal details. Inputs and outputs are kept for 30 days.")}

${t("The requests in this demo are made up.")}

${linked("See [usage] for totals.", ROUTES.usage)}
`,
  }),
  ...page({
    path: ROUTES.routers,
    title: "Model Routers",
    summary:
      "Set rules once, and let a router pick the model for each request.",
    description: "A sample project's Model Routers and their rules.",
    art: CONSOLE_ART,
    related: [ROUTES.models, ROUTES.requests, ROUTES.settings],
    body: (t, linked) => `
${t("A router picks the model for each request, using rules you set.")} ${t("Send its ID as configId.")} ${t("You don't name a model.")}

## ${t("Rules")}

- **${t("Allowed models")}.** ${t("All models, only the ones you choose, or all except the ones you choose.")}
- **${t("Prefer")}.** ${t("Lower cost, speed or quality.")}
- **${t("Most credits for one result")}.** ${t("Models that would cost more than this are skipped.")}
- **${t("Try the next model when one is busy")}.** ${t("Otherwise requests wait their turn when you reach the most you can run at once.")}

${t("Changes apply to new requests only.")}

## ${t("Test it")}

${t("Shows which model your saved rules would pick.")} ${t("Nothing is made and it's free.")}

## ${t("Delete router")}

${t("Requests that send its ID fail right away.")} ${t("This can't be undone.")}

${t("Everything here is simulated. The order for speed and quality is made up.")}

${linked("See what your requests did in [Requests].", ROUTES.requests)}
`,
  }),
  ...page({
    path: ROUTES.settings,
    title: "Project settings",
    summary: "Set a monthly cap, manage environments, rename or archive.",
    description: "A sample project's cap, environments and name.",
    art: CONSOLE_ART,
    related: [ROUTES.keys, ROUTES.usage, ROUTES.credits],
    body: (t, linked) => `
${t("Each project has its own settings. Credits are shared.")}

## ${t("Monthly cap")}

${t("Stops this project from using more than its share of credits.")} ${t("We'll email you at 80% and when the cap is reached.")} ${t("New requests then fail with a 402 error.")} ${t("Leave this empty for no cap.")}

## ${t("Environments")}

${t("Use environments to keep keys, usage and tests apart.")} ${t("Each key stays in the environment it was created in.")} ${t("Every project starts with Production, Staging and Development. Production can't be renamed or removed.")}

## ${t("Archive project")}

${t("Turns off every key for good.")} ${t("You can restore the project at any time, but you'll need to create new keys.")} ${t("Usage and saved creations are kept.")}

${t("Everything here is simulated, so no email is sent.")}

${linked("Create a key in [API keys].", ROUTES.keys)}
`,
  }),
  ...page({
    path: ROUTES.security,
    title: "Security",
    summary:
      "Single sign-on, rules for API keys and an audit log, for an organization.",
    description: "Try single sign-on and key rules in a sample organization.",
    art: CONSOLE_ART,
    related: [ROUTES.keys, ROUTES.settings, ROUTES.logIn],
    body: (t, linked) => `
${t("Choose how people log in, and what keys are allowed to do.")} ${t("Every project follows the same rules.")}

## ${t("Single sign-on")}

1. ${t("Connect a login provider, such as Okta or Microsoft Entra ID.")}
2. ${t("Show that you own your company's domain, with a TXT record.")}
3. ${t("Test it with your own account.")}

${t("Passwords still work until you require single sign-on.")} ${t("Before that, you decide about people outside your domain and save recovery codes.")} ${t("API keys are not affected.")}

## ${t("Key rules")}

${t("Set the longest time a key can last, and who can create production keys.")} ${t("You see which keys don't follow the rule first, and it starts on a date you pick.")}

## ${t("Audit log")}

${t("Who changed what, when and from where.")} ${t("Filter it, or download it as a CSV file.")}

${t("This page is a proposal, and everything here is simulated.")}

${linked("See your keys in [API keys].", ROUTES.keys)}
`,
  }),
  ...page({
    path: ROUTES.enterprise,
    title: "Enterprise setup",
    summary:
      "Ask about a contract, try a pilot, follow the signatures and set up your organization.",
    description: "See how a sample organization moves to a contract.",
    art: CONSOLE_ART,
    related: [ROUTES.contract, ROUTES.security, ROUTES.members],
    body: (t, linked) => `
${t("Ask about contracts, invoices, single sign-on and higher limits. Your keys and credits stay as they are until you sign something.")}

- **${t("Pilot")}.** ${t("It has its own credits and an end date. When either runs out, requests stop and nothing is charged.")}
- **${t("Signing")}.** ${t("Both sides sign, and the contract starts on its date.")}
- **${t("Setup")}.** ${t("Connect single sign-on, add an invoice contact, invite your team, move your project and create a key. Moving a project changes only what pays for it.")}

${t("Choose an example to see the page on a later day.")}

${t("This page is a proposal. The contract and prices are made up, and nothing is sent.")}

${linked("See what a contract looks like later in [Billing with a contract].", ROUTES.contract)}
`,
  }),
  ...page({
    path: ROUTES.contract,
    title: "Billing with a contract",
    summary:
      "Committed credits, invoices and renewal, for an organization that pays by contract.",
    description: "See contract billing in a sample organization.",
    art: CONSOLE_ART,
    related: [ROUTES.credits, ROUTES.usage, ROUTES.security],
    body: (t, linked) => `
${t("Some organizations agree to a number of credits for a year and pay by invoice.")} ${t("This page shows how much of it is used.")}

- **${t("Extra use")}.** ${t("Going over doesn't stop requests. Extra use is invoiced each month, unless you set a hard cap.")}
- **${t("Invoices")}.** ${t("Pay by bank transfer. The bank details are only on the invoice.")}
- **${t("Renewal")}.** ${t("Ending the contract needs notice in writing. No button here ends it.")}

## ${t("When an invoice is overdue")}

${t("Requests still work at first. After 30 days, access can be suspended, with at least 10 days' notice.")} ${t("An amount that's being checked doesn't lead to suspension.")}

${t("Choose an example to see the page on another day, such as when an invoice is overdue.")}

${t("This page is a proposal. The contract, invoices and prices are made up, and nothing can be paid here.")}

${linked("For credits you buy ahead, see [Billing].", ROUTES.credits)}
`,
  }),
  ...page({
    path: ROUTES.limits,
    title: "Limits",
    summary:
      "What the account can use at once, in a day and in a month, and the caps you set.",
    description: "See the limits of a sample account, and set caps.",
    art: CONSOLE_ART,
    related: [ROUTES.usage, ROUTES.credits, ROUTES.settings],
    body: (t, linked) => `
${t("All projects share the limits of the account's tier. The tier follows what was bought in total, and a new tier applies right away.")}

| ${[t("Tier"), t("Total bought"), t("At once"), t("Requests a day"), t("Buy in 30 days")].join(" | ")} |
| --- | --- | --- | --- | --- |
${TIER_ROWS(t("Start here"))}

${t("Running at once and requests a day count for each model.")}

- **${t("Running at once")}.** ${t("Extra requests wait. They don't fail")}.
- **${t("Requests a day")}.** ${t("Each request stops counting after 24 hours")}. ${t("Over the limit, new requests fail with a 429 error.")}
- **${t("Caps you set")}.** ${t("A cap is the most credits a project or a key can use in a calendar month. New requests then fail with a 402 error, and running tasks finish.")}

${t("Someone who needs more than the next tier gives can ask for it here. In this demo, nothing is sent.")}

${linked("To move to a higher tier, add credits in [Billing].", ROUTES.credits)}
`,
  }),
  ...page({
    path: ROUTES.status,
    title: "API status",
    summary:
      "Whether each part of the API works, and what is being done about a problem.",
    description: "See a sample status page and a sample incident.",
    art: CONSOLE_ART,
    related: [ROUTES.help, ROUTES.requests, ROUTES.support],
    body: (t, linked) => `
${t("See if a model, uploads, the console or billing has a problem.")} ${t("Each incident lists its updates, newest first, and says if you need to change anything.")}

## ${t("When tasks are slow to start")}

${t("Tasks you've already sent stay in the queue and start by themselves, oldest first. Sending them again only makes the wait longer. You can cancel the ones that haven't started.")}

${t("Choose an example to see what a problem looks like.")}

${t("This page is a proposal. Its incidents are made up, and it doesn't show the real status of Runway's API.")}

${linked("If your own requests fail, look in [requests].", ROUTES.requests)}
`,
  }),
  ...page({
    path: ROUTES.retiring,
    title: "When a model retires",
    summary:
      "Which keys and routers still use a retiring model, and how to switch.",
    description: "See a sample notice for a model that retires.",
    art: CONSOLE_ART,
    related: [ROUTES.help, ROUTES.routers, ROUTES.keys],
    body: (t, linked) => `
${t("A model can retire. After its last day, requests to it fail.")} ${t("This page lists the keys and routers that still use it.")}

1. ${t("See what still uses the model.")}
2. ${t("Try your latest request on the new model.")}
3. ${t("Change the model name in your code, and check the differences in price, length and shape.")}

${linked("[Model Routers] skip a retired model, so you don't need to change code that uses one.", ROUTES.routers)}

${t("Choose an example to see another day, such as when a model has retired and an app still calls it.")}

${t("This page is a proposal. Its models, prices and numbers are made up, and trying a request charges nothing.")}
`,
  }),
  ...page({
    path: ROUTES.webhooks,
    title: "Webhooks",
    summary:
      "A proposal for getting told when a task finishes, with a log of every delivery.",
    description: "Try a proposal for webhooks in the console.",
    art: CONSOLE_ART,
    related: ["/guides/webhooks", ROUTES.requests, ROUTES.keys],
    body: (t, linked) => `
${t("The Runway API doesn't send webhooks yet. This page shows how they could work in the console.")}

1. ${t("Choose an environment, and which events to hear about.")}
2. ${t("Copy the signing secret. It's shown once.")}
3. ${t("Send a test, and see what the endpoint answered.")}

${t("Each delivery shows what was sent, what came back and every try. An endpoint that fails for 24 hours is paused, and missed deliveries can be sent later.")}

${linked("To learn when a task finishes today, read [Webhooks] in the docs.", "/guides/webhooks")}

${t("Everything here is simulated. The address is a fixed example, the secret signs nothing, and no request leaves your browser.")}
`,
  }),
  ...page({
    path: ROUTES.terms,
    title: "Changed terms",
    summary:
      "How the console could tell you about new terms, and ask you to agree.",
    description: "See an example of how new terms could be announced.",
    art: CONSOLE_ART,
    related: [ROUTES.policy, ROUTES.console, ROUTES.credits],
    body: (t, linked) => `
${t("Runway's terms aren't really changing. This page shows how the console could tell you when they do.")}

1. ${t("Compare each change with how it works now.")}
2. ${t("See what pauses if you don't agree, and what keeps working.")}
3. ${t("Agree, or come back before the date.")}

${t("Existing keys keep working either way. Price changes wait until you agree.")}

${linked("Choose an example to see another day, or how it works in an organization. [Policy] lists other decisions about your account.", ROUTES.policy)}

${t("Everything here is made up. Your answer isn't saved and binds you to nothing.")}
`,
  }),
  ...page({
    path: ROUTES.emails,
    title: "Email settings",
    summary: "Choose what the console emails you about.",
    description: "Try a proposal for email settings in the console.",
    art: CONSOLE_ART,
    related: [ROUTES.status, ROUTES.usage, ROUTES.console],
    body: (t, linked) => `
${t("Choose which emails you get. A few are always on, because you need them to keep your app running.")}

- ${t("Slow requests: choose a model, a key and how slow is too slow.")}
- ${linked("Problems at Runway: these follow the [API status] page.", ROUTES.status)}
- ${t("Tips and developer updates: off until you turn them on.")}

${t("You can also change the address. A code goes to the new one, and the old one works until you enter it.")}

${t("Everything here is simulated. The addresses and the code are samples, no email is sent, and your choices last until you leave the page.")}
`,
  }),
  ...page({
    path: ROUTES.exports,
    title: "Exports",
    summary: "Download larger usage files, or get one every month.",
    description: "Export the demo account's usage by day, hour or request.",
    art: CONSOLE_ART,
    related: [ROUTES.usage, ROUTES.requests, ROUTES.emails],
    body: (t, linked) => `
${t("Export usage for one project or all of them.")} ${t("The totals match the Usage page.")}

1. ${t("Choose the dates, and a row for each day, hour or request.")}
2. ${t("Choose CSV or JSON Lines.")}
3. ${t("Download the file when it's ready.")}

${t("One file holds 25,000 rows. A longer export can be split into a file for each month.")}

${t("A monthly export prepares the month before on the 1st.")}

${linked("For a quick download of what you see now, use Export on [Usage].", ROUTES.usage)}

${t("Everything here is simulated. Files are made in your browser from sample usage, and no email is sent.")}
`,
  }),
  ...page({
    path: ROUTES.policy,
    title: "Policy",
    summary:
      "Notices, warnings and suspensions under the Usage Policy, and how to appeal.",
    description: "See how a policy decision and an appeal could work.",
    art: CONSOLE_ART,
    related: [ROUTES.requests, ROUTES.keys, ROUTES.help],
    body: (t, linked) => `
${t("This page shows decisions about your account: a notice, a warning, a model that is turned off, or a suspension.")} ${t("Each one says what happened, what to do next, and whether you can appeal.")}

1. ${t("Read the decision, and review the blocked requests.")}
2. ${t("Fix the cause, or disable the key that sent them.")}
3. ${t("If you think the decision is a mistake, appeal it from the same page.")}

${linked("Blocked requests are listed in [Requests] with the reason for each one.", ROUTES.requests)}

${t("This page is a proposal. Its decisions are made up, and the appeal is a fixed example that is never sent.")}
`,
  }),
  ...page({
    path: ROUTES.overview,
    title: "Overview",
    summary:
      "Every project in an organization side by side, with what changed and what needs attention.",
    description: "A sample organization's projects, side by side.",
    art: CONSOLE_ART,
    related: [ROUTES.members, ROUTES.keys, ROUTES.usage],
    body: (t, linked) => `
${t("This page appears once an organization has a second person and a second project.")} ${t("It compares the credits, requests and success of the projects you can see.")}

${t("Below them are the projects that changed most, keys that expire soon, and caps that were reached.")}

${t("Everything here is simulated.")}

${linked("Choose roles in [Members].", ROUTES.members)}
`,
  }),
  ...page({
    path: ROUTES.approvals,
    title: "Approvals",
    summary:
      "Ask for what your role can't do, such as buying credits, and answer what others ask for.",
    description: "Try asking for credits or a role in a sample organization.",
    art: CONSOLE_ART,
    related: [ROUTES.members, ROUTES.credits, ROUTES.organization],
    body: (t, linked) => `
${t("A Developer or Viewer can ask for credits or for another role. A request ends after 7 days without an answer.")}

${t("Owners and admins see every request. Billing admins see requests for credits. Saying yes does it at once.")}

${t("Everything here is simulated. No email is sent, and nothing is charged.")}

${linked("See what each role can do in [Members].", ROUTES.members)}
`,
  }),
  ...page({
    path: ROUTES.organization,
    title: "Organization settings",
    summary:
      "Rename an organization, make someone else the owner, leave it, or close it.",
    description: "Try transferring or closing a sample organization.",
    art: CONSOLE_ART,
    related: [ROUTES.members, ROUTES.approvals, ROUTES.security],
    body: (t, linked) => `
${t("Only the owner can rename, transfer or close the organization. Anyone else can leave it.")}

## ${t("Transfer")}

${t("The new owner has 7 days to accept. Until then, nothing changes.")}

## ${t("Close")}

${t("Every key stops at once. The owner can reopen the organization for 30 days, but the old keys stay off.")}

${t("Everything here is simulated.")}

${linked("See who is in the organization in [Members].", ROUTES.members)}
`,
  }),
  ...page({
    path: ROUTES.members,
    title: "Members",
    summary:
      "Invite people to an organization, choose what each one can do, and take them out again.",
    description: "Try roles and invitations in a sample organization.",
    art: CONSOLE_ART,
    related: [ROUTES.overview, ROUTES.keys, ROUTES.security],
    body: (t, linked) => `
${t("Each person logs in with their own account. A role decides what they can do.")}

| ${[t("Role"), t("Can"), t("Can't")].join(" | ")} |
| --- | --- | --- |
| ${t("Owner")} | ${t("Everything")} | |
| ${t("Admin")} | ${t("Invite people, change roles, buy credits and create keys")} | ${t("Transfer or close the organization")} |
| ${t("Billing admin")} | ${t("Buy credits, set caps and see invoices")} | ${t("Create keys or invite people")} |
| ${t("Developer")} | ${t("Create and disable keys, see usage and requests")} | ${t("Buy credits or invite people")} |
| ${t("Viewer")} | ${t("See masked keys, usage and requests")} | ${t("Change anything")} |

${t("People can use every project, or only the ones you choose. Admins always have every project.")}

## ${t("Invitations")}

${t("An invitation works for 7 days. Send it again to replace the link, or withdraw it.")}

## ${t("When someone leaves")}

${t("They lose access at once. Their keys keep working until someone who manages keys keeps or disables each one.")}

${t("Everything here is simulated, and no invitation email is sent.")}

${linked("See who each key belongs to in [API keys].", ROUTES.keys)}
`,
  }),
  ...page({
    path: ROUTES.logIn,
    title: "Log in",
    summary: "Log in with Google, Apple or your email address and password.",
    description: "Log in to the sample account for this demo.",
    art: CONSOLE_ART,
    related: [ROUTES.resetPassword, ROUTES.signUp, ROUTES.support],
    body: (t, linked) => `
${t("Log in the same way you signed up: with Google, Apple, or an email address and password.")}

${t("After an email about a login from a new device, you can confirm that it was you or change your password.")}

${t("This demo fills in sample details and never accepts real ones.")}

${linked("Forgot your password? [Reset it]. New here? [Create your account].", ROUTES.resetPassword, ROUTES.signUp)}
`,
  }),
  ...page({
    path: ROUTES.companyLogIn,
    title: "Log in with your company",
    summary:
      "Log in through your company's login provider, or with a recovery code.",
    description: "Try company login with sample details.",
    art: CONSOLE_ART,
    related: [ROUTES.logIn, ROUTES.security, ROUTES.support],
    body: (t, linked) => `
1. ${t("Enter your work email.")}
2. ${t("Log in on your company's page, such as Okta.")}
3. ${t("You come back here. The first time, you see your role and projects.")}

${t("If your company hasn't added you yet, you can ask for access.")}

## ${t("Recovery codes")}

${t("If the login provider doesn't answer, an owner can use a recovery code and a second code from their email. Each recovery code works once.")} ${t("After 5 wrong codes, they stop working for an hour.")} ${t("API keys keep working.")}

${t("Choose an example at the bottom of the page to see what else can happen, such as a provider that is down.")}

${t("This page is a proposal. It fills in sample details, never accepts real ones and sends no email.")}

${linked("Set it up in [Security].", ROUTES.security)}
`,
  }),
  ...page({
    path: ROUTES.resetPassword,
    title: "Reset your password",
    summary: "Get a link by email, then choose a new password.",
    description: "Go through a sample password reset. No email is sent.",
    art: CONSOLE_ART,
    related: [ROUTES.logIn, ROUTES.support],
    body: (t, linked) => `
1. ${t("Enter your email address. If it has an account, you get a link.")}
2. ${t("Open the link. It works once, for 1 hour.")}
3. ${t("Choose a password with at least 12 characters.")}

${t("Saving it logs you out on every other device. Your API keys still work.")}

${t("This demo sends no email and never accepts a real password.")}

${linked("If the email doesn't arrive, [contact support].", ROUTES.support)}
`,
  }),
  ...page({
    path: ROUTES.support,
    title: "Contact support",
    summary: "Write to support without logging in.",
    description: "A sample support form for people who can't log in.",
    art: CONSOLE_ART,
    related: [ROUTES.logIn, ROUTES.resetPassword],
    body: (t, linked) => `
${t("Choose a topic. You don't need to log in.")}

${t("The email address and the message are samples. You can't type your own in this demo, and nothing is sent or saved.")}

${linked("With an account, use [Help] in the console, which can add the details of a request.", ROUTES.help)}
`,
  }),
  ...page({
    path: ROUTES.help,
    title: "Help",
    summary:
      "Send support a message from the console, with the details of a failed request.",
    description: "Write to support, or look up an error.",
    art: CONSOLE_ART,
    related: [ROUTES.requests, ROUTES.support],
    body: (t, linked) => `
${t("Choose a topic and say what happened.")}

${t("When you open Help from a failed request, its ID, failure code, key name and time are added. Your full key and your prompt never are.")}

${t("This demo doesn't send or save your message.")}

${linked("Find a failed request in [requests].", ROUTES.requests)}
`,
  }),
];

/** Pages that no search engine, assistant or sitemap should list. They hold one
 * person's files, or open only from a link. A model's workspace is the
 * playground with that model chosen, so it names the playground as its source. */
export const UNLISTED = [
  ROUTES.history,
  ROUTES.shared,
  ROUTES.decision,
  ROUTES.import,
  ROUTES.gifts,
  ROUTES.idCheck,
  ROUTES.join,
  ROUTES.left,
  "/playground/[model]",
  "/share/[id]",
  "/gift/[code]",
];

/** One of these pages, in one language, or in English until it's translated. */
export function platformPage(route: string, lang: Lang) {
  const path = localPath(route, lang);
  const found =
    PLATFORM_PAGES.find((entry) => entry.path === path) ??
    PLATFORM_PAGES.find((entry) => entry.path === route);
  if (!found) throw new Error(`Add ${path} to platform-pages.ts.`);
  return found;
}

/** The link preview of an unlisted page, with its own title and the image and
 * video of its part of the platform. */
export const sectionCard = (route: string, title: string, lang: Lang) => ({
  title,
  lang,
  path: localPath(route, lang),
  versions: versionsOf(route),
  art: route.startsWith(ROUTES.playground) ? PLAYGROUND_ART : CONSOLE_ART,
  built: true,
});
