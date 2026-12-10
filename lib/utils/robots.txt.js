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

// 国内搜索引擎爬虫（中国 AI 的服务端检索多依赖这些索引：百度→文心、搜狗→元宝、神马/夸克→通义千问）
const CN_SEARCH_CRAWLERS = [
  'Baiduspider',
  'Baiduspider-render',
  'Sogou web spider',
  '360Spider',
  'YisouSpider'
]

// Bytespider 抓取频率较高，单独加抓取间隔
const CRAWL_DELAYS = {
  Bytespider: 5
}

export function generateRobotsTxt(props) {
  const { siteInfo } = props
  const LINK = siteInfo?.link
  const aiRules = [...AI_CRAWLERS, ...CN_SEARCH_CRAWLERS]
    .map(agent => {
      const delay = CRAWL_DELAYS[agent]
      return delay
        ? `User-agent: ${agent}\nAllow: /\nCrawl-delay: ${delay}`
        : `User-agent: ${agent}\nAllow: /`
    })
    .join('\n\n')
  const content = `# 拾光博客 ${LINK} — 欢迎搜索引擎与 AI 爬虫抓取\n\n${aiRules}\n\nUser-agent: *\nAllow: /\n\nHost: ${LINK}\n\nSitemap: ${LINK}/sitemap.xml\n`
  try {
    fs.mkdirSync('./public', { recursive: true })
    fs.writeFileSync('./public/robots.txt', content)
  } catch (error) {
    // 在vercel运行环境是只读的，这里会报错；
    // 但在vercel编译阶段、或VPS等其他平台这行代码会成功执行
  }
}
