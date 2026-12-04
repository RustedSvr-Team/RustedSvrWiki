import starlight from "@astrojs/starlight";
import tailwindcss from "@tailwindcss/vite";
import AstroPWA from "@vite-pwa/astro";
import mermaid from "astro-mermaid";
import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import starlightImageZoom from "starlight-image-zoom";
import starlightLinksValidator from "starlight-links-validator";
import starlightSidebarTopics from "starlight-sidebar-topics";
import starlightScrollToTop from "starlight-scroll-to-top";
import vue from "@astrojs/vue";
import sitemap from "@astrojs/sitemap";
// 新增：导入压缩插件
import compression from 'vite-plugin-compression';

export default defineConfig({
  outDir: "./build",
  site: "https://rustedsvrwiki.de5.net/",
  integrations: [
    vue(),
    sitemap(),
    starlight({
      title: "铁锈战争开服教程",
      description: "铁锈战争Rusted Warfare开服Wiki，RW-HPS、Rukkit服务端搭建教程，插件配置、内网穿透、排错方案，新手服主零基础自建公网联机服务器。带你从拿到服务端到成功开服，一步步上手。",
      head: [
        {
          tag: "meta",
          attrs: {
            name: "keywords",
            content: "铁锈战争开服, 铁锈战争服务器搭建, 铁锈战争联机教程, 铁锈战争插件, 铁锈战争服务端, Rusted Warfare 开服, RW-HPS 教程, Rukkit 教程",
          },
        },
        {
          tag: "link",
          attrs: {
            rel: "preconnect",
            href: "https://licensebuttons.net"
          },
        },
      ],
      locales: {
        root: {
          label: "简体中文",
          lang: "zh-CN",
        },
      },
      favicon: "/favicon.ico",
      logo: { 
        src: "./src/assets/logo.svg",
        alt: "RustedSvrWiki 铁锈战争开服教程wiki LOGO" 
      },
      lastUpdated: true,
      customCss: ["./src/styles/global.css"],
      plugins: [
        starlightSidebarTopics([
          {
            label: "引导",
            link: "/general/intro",
            icon: "seti:bazel",
            id: "basics",
            items: [
              {
                label: "入门必读",
                items: [
                  {
                    label: "开篇与阅读指引",
                    collapsed: false,
                    items: ["general/intro", "general/touplist", "general/reading-guide"],
                  },
                ],
              },
            ],
          },
          {
            label: "正文部分",
            link: "/start/intro",
            id: "Go",
            icon: "open-book",
            items: [
              {
                label: "教程主体",
                items: [
                  {
                    label: "快速开始",
                    collapsed: false,
                    items: ["start/intro"],
                  },
                  {
                    label: "准备工作",
                    items: [
                      "start/preparation/intro",
                      {
                        label: "基础知识",
                        collapsed: true,
                        items: [
                          "start/start/basic/intro",
                          "start/start/basic/what-is-server",
                        ],
                      },
                      {
                        label: "Java 安装",
                        collapsed: true,
                        items: ["start/preparation/java/intro"],
                      },
                      {
                        label: "文本编辑器",
                        collapsed: true,
                        items: ["start/preparation/text-editor/intro"],
                      },
                    ],
                  },
                  {
                    label: "搭建服务器",
                    items: [
                      "start/start/intro",
                      {
                        label: "服务端选型与下载",
                        collapsed: true,
                        items: [
                          "start/start/server-core-choose/intro",
                          "start/start/server-core-choose/rwhps",
                          "start/start/server-core-choose/rukkit",
                        ],
                      },
                      "start/start/launch-server",
                      {
                        label: "生产环境部署",
                        collapsed: true,
                        items: [
                          "start/start/purchase-server/intro",
                          "start/start/purchase-server/server-configuration",
                          "start/start/purchase-server/optional-methods",
                          "start/start/purchase-server/connect-to-the-cloud",
                          "start/start/purchase-server/intranet-penetration",
                          "start/start/purchase-server/frp",
                        ],
                      },
                    ],
                  },
                ],
              },
                          {
                            label: "杂谈",
                            collapsed: false,
                            items: [
                              "general/other/learn",
                            ],
                          },
            ],
          },
          {
            label: "RW-HPS 核心",
            link: "/rwhps/intro",
            icon: "code-branch",
            id: "rwhps",
            items: [
              {
                label: "RW-HPS",
                items: [
                  "rwhps/intro",
                  {
                    label: "驱动服务器",
                    collapsed: false,
                    items: [
                      "rwhps/start/launch-server",
                      "rwhps/start/server-dir-structure",
                      "rwhps/start/config-server",
                      "rwhps/start/connect-to-server",
                      "rwhps/start/server-management-command",
                    ],
                  },
                  {
                    label: "插件与玩法",
                    items: [
                      "rwhps/extension/intro",
                          {
                            label: "玩法",
                            collapsed: false,
                            items: [
                              "rwhps/extension/advanced/maps",
                              "rwhps/extension/advanced/mods",
                            ],
                          },
                      {
                        label: "插件体系",
                        collapsed: false,
                        items: [
                          "rwhps/extension/plugins/intro",
                          {
                            label: "基础说明",
                            collapsed: false,
                            items: [
                              "rwhps/extension/plugins/more/intro",
                              "rwhps/extension/plugins/more/plugin-download",
                              "rwhps/extension/plugins/more/jsonintro",
                              "rwhps/extension/plugins/more/plugin-backdoor",
                              "rwhps/extension/plugins/more/plugin-troubleshooting",
                              "rwhps/extension/plugins/more/faq",
                              "rwhps/extension/plugins/more/tittle-tattle",
                            ],
                          },
                          {
                            label: "前置依赖",
                            collapsed: true,
                            items: [
                              "rwhps/extension/plugins/plugin-dependencies/intro",
                              {
                                label: "占位符",
                                collapsed: true,
                                items: [
                                  "rwhps/extension/plugins/plugin-dependencies/placeholderapi/intro",
                                ],
                              },
                            ],
                          },
                          {
                            label: "公开列表",
                            collapsed: true,
                            items: [
                              "rwhps/extension/plugins/uplist/intro",
                              "rwhps/extension/plugins/uplist/officaluplist",
                              "rwhps/extension/plugins/uplist/outheruplist",
                            ],
                          },
                          {
                            label: "聊天过滤/反违禁词",
                            collapsed: true,
                            items: [
                              "rwhps/extension/plugins/word-filtering/intro",
                              "rwhps/extension/plugins/word-filtering/sensitivewordfilter",
                            ],
                          },
                          {
                            label: "CNKD分支必读",
                            collapsed: false,
                            items: [
                              "rwhps/extension/plugins/cnkdnext/intro",
                              "rwhps/extension/plugins/cnkdnext/plugin-sdk",
                              "rwhps/extension/plugins/cnkdnext/plugins-update",
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            label: "Rukkit 核心",
            link: "/rukkit/intro",
            icon: "code-branch",
            id: "rukkit",
            items: [
              {
                label: "入门必读",
                items: [
                  {
                    label: "开篇与阅读指引",
                    collapsed: false,
                    items: ["general/intro", "general/reading-guide"],
                  },
                ],
              },
            ],
          },
          {
            label: "插件WIKI（需迁移）",
            link: "/pluginswiki/intro",
            icon: "list-format",
            id: "pluginswiki",
            items: [
              {
                label: "ToUpList",
                collapsed: true,
                items: [
                            "pluginswiki/touplist/intro", 
                            "pluginswiki/touplist/whatistoup", 
                            "pluginswiki/touplist/gettingstarted", 
                          {
                            label: "入门篇",
                            collapsed: false,
                            items: [
                                {
                                  label: "环境准备",
                                  collapsed: false,
                                  items: [
                                    "pluginswiki/touplist/basics/prerequisite/info",
                                              {
                                                label: "关于签名API",
                                                collapsed: false,
                                                items: [
                                                  "pluginswiki/touplist/basics/prerequisite/api/intro",
                                                  "pluginswiki/touplist/basics/prerequisite/api/load",
                                                ],
                                              },
                              "pluginswiki/touplist/basics/prerequisite/configuration",
                                  ],
                                },
                            ],
                          },
              {
                label: "进阶篇",
                items: [
                                              {
                                                label: "代理/frp实操附录",
                                                collapsed: false,
                                                items: [
                                                          "pluginswiki/touplist/advanced/proxy/intro",
                                                          "pluginswiki/touplist/advanced/proxy/startwindows",
                                                          "pluginswiki/touplist/advanced/proxy/startubantu",
                                                ],
                                              },

                ],
              },
                ],
              },
            ],
          },
          {
            label: "关于",
            link: "/about/intro",
            icon: "list-format",
            id: "about",
            items: [
              {
                label: "项目相关",
                items: ["about/intro", "about/todo", "about/update"],
              },
            ],
          },
        ]),
        starlightLinksValidator(),
        starlightImageZoom(),
        starlightScrollToTop(),
      ],
      components: {
        LastUpdated: "./src/components/LastUpdated.astro",
        Head: "./src/components/Head.astro",
        Pagination: "./src/components/CustomPagination.astro",
      },
    }),
],
  vite: {
    plugins: [
      tailwindcss(),
      // 新增：构建时生成 .gz 文件
      compression({
        // 只压缩文本类资源，避免压缩图片等已压缩文件
        filter: /\.(html|css|js|json|svg|xml|txt|map)$/i,
        algorithm: 'gzip',
        threshold: 100,          // 小于 100 字节的文件不压缩
        deleteOriginFile: false, // 保留原始文件，生成 .gz 副本
      }),
    ],
    ssr: {
      noExternal: ["date-fns", "workbox-window"],
    },
  },
  markdown: {
    processor: unified(),
  },
});