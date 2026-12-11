const existingSiteUrl = "https://yzn-agency.vercel.app";
const configuredUrl = new URL(process.env.SITE_URL || existingSiteUrl);

if (configuredUrl.protocol !== "https:" || configuredUrl.username || configuredUrl.password ||
    configuredUrl.pathname !== "/" || configuredUrl.search || configuredUrl.hash) {
  throw new Error("SITE_URL must be an HTTPS origin without credentials, a path, or query parameters.");
}

export const siteUrl = configuredUrl.origin;
