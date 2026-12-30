/** A section's address on its page, the same in every language because it comes
 * from the English name or ID. */
export const anchorOf = (name: string) =>
  name.toLowerCase().replaceAll(" ", "-");
