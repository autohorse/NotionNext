const BLOG = require('./blog.config')

/**
 * sitemap 交给 /pages/sitemap.xml.js 动态生成；
 * robots.txt 由 post-build 的 next-sitemap 生成，显式欢迎 AI 爬虫抓取。
 */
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

// 国内搜索引擎爬虫（中国 AI 的服务端检索多依赖这些索引）
const CN_SEARCH_CRAWLERS = [
  'Baiduspider',
  'Baiduspider-render',
  'Sogou web spider',
  '360Spider',
  'YisouSpider'
]

module.exports = {
  siteUrl: BLOG.LINK,
  changefreq: 'daily',
  priority: 0.7,
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      { userAgent: '*', allow: '/' },
      ...[...AI_CRAWLERS, ...CN_SEARCH_CRAWLERS].map(userAgent =>
        userAgent === 'Bytespider'
          ? { userAgent, allow: '/', crawlDelay: 5 }
          : { userAgent, allow: '/' }
      )
    ],
    additionalSitemaps: [`${BLOG.LINK}/sitemap.xml`]
  },
  sitemapSize: 7000
}
