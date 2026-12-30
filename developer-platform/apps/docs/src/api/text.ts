// Every sentence of the reference goes through here with {name} values, so a
// translation can replace it.

export const t = (text: string, values: Record<string, string> = {}) =>
  text.replace(/\{(\w+)\}/g, (all, name) => values[name] ?? all);
