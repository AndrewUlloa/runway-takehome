// Sample searches, and what to do when one finds nothing.

export const SEARCHES: readonly { query: string; fix: string }[] = [
  { query: "seedance 2.6", fix: "Add a page for this model" },
  { query: "api key", fix: "Add a page about keys" },
  { query: "price", fix: "Add a pricing page" },
  { query: "image to video", fix: "Add a guide" },
  { query: "batch discount", fix: "Say whether volume prices exist" },
  { query: "negative prompt", fix: "Say whether it is supported" },
  { query: "webhook retry", fix: "Add “retry” to the webhooks page" },
  { query: "changelog", fix: "Add a changelog" },
  { query: "invoice", fix: "Link to billing in the console" },
  { query: "add credits", fix: "Add a page about credits" },
  { query: "429", fix: "List this status with the errors" },
  { query: "gen4.5", fix: "Add a page for this model" },
  { query: "last frame", fix: "Explain first and last frames" },
  { query: "ratio", fix: "List the sizes for each model" },
  { query: "poll task", fix: "Explain how to wait for a task" },
  { query: "kling", fix: "Add a page for this model" },
];
