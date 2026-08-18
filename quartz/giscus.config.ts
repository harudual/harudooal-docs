/**
 * Giscus config for Quartz Comments.
 *
 * data-repo is filled in. data-repo-id / data-category-id are unknown
 * until the giscus GitHub App is installed.
 *
 * TODO:
 * 1) Install https://github.com/apps/giscus on harudual/harudooal-docs
 * 2) Open https://giscus.app/ko , select the repo + Comments/Announcements
 * 3) Paste data-repo-id and data-category-id into the TODOs below
 */
export const giscusConfig = {
  provider: "giscus" as const,
  options: {
    // data-repo
    repo: "harudual/harudooal-docs" as const,
    // TODO: paste data-repo-id from https://giscus.app/ko
    repoId: "TODO_GISCUS_REPO_ID",
    category: "Announcements",
    // TODO: paste data-category-id from https://giscus.app/ko
    categoryId: "TODO_GISCUS_CATEGORY_ID",
    mapping: "pathname" as const,
    strict: false,
    reactionsEnabled: true,
    inputPosition: "bottom" as const,
    lang: "ko",
    // giscus theme: preferred_color_scheme
    themeUrl: "https://giscus.app/themes",
    lightTheme: "preferred_color_scheme",
    darkTheme: "preferred_color_scheme",
  },
}
