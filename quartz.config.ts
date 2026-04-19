import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Configuracion de Quartz 4
 *
 * Referencia: https://colombiadevs.github.io/configuration
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Sistema de conocimiento de Neovim",
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: null,
    locale: "es-ES",
    baseUrl: "neovim-knowledge",
    ignorePatterns: [
      "_*/**",
      "**/_*/**",
      "meta/**",
      "templates/**",
      "**/meta/**",
      "**/templates/**",
      ".obsidian"
    ],
    defaultDateType: "created",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: "Inter",
        body: "IBM Plex Sans",
        code: "JetBrains Mono",
      },
      colors: {
        lightMode: {
          light: "#f3f6f8",
          lightgray: "#d7e0e6",
          gray: "#6f7d87",
          darkgray: "#223038",
          dark: "#101418",
          secondary: "#157a4b",
          tertiary: "#0f6f7e",
          highlight: "rgba(15, 111, 126, 0.12)",
          textHighlight: "#2ec27e40",
        },
        darkMode: {
          light: "#0b0f13",
          lightgray: "#1b252c",
          gray: "#66727c",
          darkgray: "#dce6ed",
          dark: "#f4f9fd",
          secondary: "#2ec27e",
          tertiary: "#2ab6c7",
          highlight: "rgba(42, 182, 199, 0.14)",
          textHighlight: "#2ec27e52",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.TableOfContents({ maxDepth: 1 }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
    ],
  },
}

export default config
