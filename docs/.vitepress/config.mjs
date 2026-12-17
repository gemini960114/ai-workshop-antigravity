import { defineConfig } from 'vitepress'
import { githubSlugify } from '../../scripts/slugify.mjs'

const enUnits = [
  { text: '00. Cloud vs. Local', link: '/guide/00_cloud_vs_local' },
  { text: '01. Getting Started with Antigravity', link: '/guide/01_antigravity' },
  { text: '01 Supplement. Antigravity Commands & Built-in Skills', link: '/guide/01b_agy_commands' },
  { text: '02. Frontend Design Skill', link: '/guide/02_frontend_design' },
  { text: '03. Office Document Processing', link: '/guide/03_office_skills' },
  { text: '04. Voucher OCR: Build Your Own Skill', link: '/guide/04_voucher_ocr' },
  { text: '05. /swarm and GitHub Pages', link: '/guide/05_swarm_pages' },
  { text: '06. Filling Web Forms with /browser', link: '/guide/06_browser_forms' },
  { text: "07. Using Someone Else's Code", link: '/guide/07_codebase' },
  { text: '08. Make Animated Videos with Remotion', link: '/guide/08_remotion' },
  { text: '09. Team Project: Locate a Sound', link: '/guide/09_sound_localization' },
  { text: '10. Filling In PDF Forms', link: '/guide/10_pdf_form' },
  { text: '11. Build an Interactive App from a Reference Site', link: '/guide/11_web_inspired' },
]

const zhUnits = [
  { text: '00. 雲端 vs 地端', link: '/zh-TW/guide/00_cloud_vs_local' },
  { text: '01. Antigravity 入門', link: '/zh-TW/guide/01_antigravity' },
  { text: '01 補充. Antigravity 常用指令與內建 Skills', link: '/zh-TW/guide/01b_agy_commands' },
  { text: '02. 前端設計 skill', link: '/zh-TW/guide/02_frontend_design' },
  { text: '03. Office 文件處理', link: '/zh-TW/guide/03_office_skills' },
  { text: '04. 核銷憑證：建立自己的 Skill', link: '/zh-TW/guide/04_voucher_ocr' },
  { text: '05. /swarm 與 GitHub Pages', link: '/zh-TW/guide/05_swarm_pages' },
  { text: '06. 用 /browser 填網頁表單', link: '/zh-TW/guide/06_browser_forms' },
  { text: '07. 讀懂並使用別人的程式碼', link: '/zh-TW/guide/07_codebase' },
  { text: '08. 用 Remotion 做動畫影片', link: '/zh-TW/guide/08_remotion' },
  { text: '09. 分組專題：聽聲辨位', link: '/zh-TW/guide/09_sound_localization' },
  { text: '10. 填寫 PDF 申請表', link: '/zh-TW/guide/10_pdf_form' },
  { text: '11. 參考現有網站做自己的互動網頁', link: '/zh-TW/guide/11_web_inspired' },
]

export default defineConfig({
  title: 'AI Agent Workshop',
  description: 'Put AI Agents to Work: From Your First Conversation to Skills, AI Teams, and Web Automation',
  head: [['meta', { name: 'theme-color', content: '#7c3aed' }]],
  base: '/ai-workshop-antigravity/',
  ignoreDeadLinks: true,
  markdown: { anchor: { slugify: githubSlugify } },
  themeConfig: {
    search: { provider: 'local' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/gemini960114/ai-workshop-antigravity' }],
  },
  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      title: 'AI Agent Workshop',
      description: 'Put AI Agents to Work: From Your First Conversation to Skills, AI Teams, and Web Automation',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/' },
          { text: 'Overview', link: '/guide/overview' },
          { text: '13 Units', items: enUnits },
          { text: 'Appendix: Prompt Cheat Sheet', link: '/guide/prompts' },
        ],
        sidebar: [
          { text: 'Introduction', items: [{ text: 'Course Overview & Units', link: '/guide/overview' }] },
          { text: 'Units', items: enUnits },
          { text: 'Appendix', items: [{ text: 'Prompt Cheat Sheet (All Units)', link: '/guide/prompts' }] },
        ],
        footer: {
          message: 'Put AI Agents to Work',
          copyright: 'Copyright © 2026 AI Agent Workshop',
        },
      },
    },
    'zh-TW': {
      label: '繁體中文',
      lang: 'zh-TW',
      link: '/zh-TW/',
      title: 'AI Agent 工作坊',
      description: '讓 AI Agent 動手幫你做事：從第一次對話，到建立 Skill、分工協作與操作網頁',
      themeConfig: {
        nav: [
          { text: '首頁', link: '/zh-TW/' },
          { text: '課程總覽', link: '/zh-TW/guide/overview' },
          { text: '十三個單元', items: zhUnits },
          { text: '附錄：提示詞速查表', link: '/zh-TW/guide/prompts' },
        ],
        sidebar: [
          { text: '課程介紹', items: [{ text: '課程總覽與單元列表', link: '/zh-TW/guide/overview' }] },
          { text: '單元', items: zhUnits },
          { text: '附錄', items: [{ text: '提示詞速查表（各單元 prompt）', link: '/zh-TW/guide/prompts' }] },
        ],
        footer: {
          message: '讓 AI Agent 動手幫你做事',
          copyright: 'Copyright © 2026 AI Agent 工作坊',
        },
      },
    },
  },
})
