import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://kharazmi-mohammadreza.github.io/",
    title: "XWORAZMI",
    description:
      "Mohammadreza Kharazmi (XWORAZMI) — AI-Assisted Software Developer. Python, AI engineering, intelligent automation, and cybersecurity.",
    author: "Mohammadreza Kharazmi",
    profile: "https://github.com/kharazmi-mohammadreza",
    ogImage: "default-og.jpg",
    lang: "en",
    timezone: "Asia/Tehran",
    dir: "ltr",
  },
  posts: {
    perPage: 6,
    perIndex: 3,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: false,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: true,
      url: "https://github.com/kharazmi-mohammadreza/kharazmi-mohammadreza.github.io/edit/main/",
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "github", url: "https://github.com/kharazmi-mohammadreza" },
    {
      name: "mail",
      url: "mailto:kharazmi.mohammadreza@yahoo.com",
    },
  ],
  shareLinks: [
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "linkedin", url: "https://www.linkedin.com/sharing/share-offsite/?url=" },
    { name: "mail", url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
