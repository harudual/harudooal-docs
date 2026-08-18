/**
 * Giscus config for Quartz Comments.
 * IDs from GitHub GraphQL after the giscus app was installed on harudual.
 */
export const giscusConfig = {
  provider: "giscus" as const,
  options: {
    repo: "harudual/harudooal-docs" as const,
    repoId: "R_kgDOT79CTw",
    category: "Announcements",
    categoryId: "DIC_kwDOT79CT84DDnbN",
    mapping: "pathname" as const,
    strict: false,
    reactionsEnabled: true,
    inputPosition: "bottom" as const,
    lang: "ko",
    themeUrl: "https://giscus.app/themes",
    lightTheme: "preferred_color_scheme",
    darkTheme: "preferred_color_scheme",
  },
}