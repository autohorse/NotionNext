import fs from 'fs'

// 显式欢迎的主流 AI 爬虫（GEO：让 AI 搜索引擎与助手明确获知可抓取）
const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'anthropic-ai',
  'Google-Extended',
  'CCBot',
  'Bytespider',
  'Amazonbot',
  'Applebot',
  'Applebot-Extended',
  'meta-externalagent',
  'cohere-ai',
  'Diffbot',
  'YouBot',
  'Bingbot'
]

export function generateRobotsTxt(props) {
  const { siteInfo } = props
  const LINK = siteInfo?.link
  const aiRules = AI_CRAWLERS.map(
    agent => `User-agent: ${agent}\nAllow: /`
  ).join('\n\n')
  const content = `# 拾光博客 ${LINK} — 欢迎搜索引擎与 AI 爬虫抓取

${aiRules}

User-agent: *
Allow: /

Host: ${LINK}

Sitemap: ${LINK}/sitemap.xml
`
  try {
    fs.mkdirSync('./public', { recursive: true })
    fs.writeFileSync('./public/robots.txt', content)
  } catch (error) {
    // 在vercel运行环境是只读的，这里会报错；
    // 但在vercel编译阶段、或VPS等其他平台这行代码会成功执行
  }
}
