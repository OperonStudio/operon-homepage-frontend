/** The one address of the public site. The bare domain redirects here. */
export const SITE_URL = "https://www.operonstudio.tech";

/** Where an agent connects. Changing it here changes every page and doc. */
export const MCP_URL = "https://operon-homepage-backend.onrender.com/mcp";

export const absolute = (path: string) => `${SITE_URL}${path}`;

/** The one address the docs repeat comes from the code. */
export const fillAddresses = (text: string) =>
  text.replaceAll("%MCP_URL%", MCP_URL);
