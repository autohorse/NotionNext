import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'
import { NextRequest, NextResponse } from 'next/server'
import { checkStrIsNotionId, getLastPartOfUrl } from '@/lib/utils'
import { idToUuid } from 'notion-utils'
import BLOG from './blog.config'

/**
 * Clerk 身份验证中间件
 */
export const config = {
  // 这里设置白名单，防止静态资源被拦截
  matcher: [
    '/((?!.*\\..*|_next|/sign-in|/auth).*)',
    '/',
    '/(api|trpc)(.*)',
    '/robots.txt',
    '/sitemap.xml',
    '/llms.txt',
    '/llms-full.txt'
  ]
}

// 限制登录访问的路由
const isTenantRoute = createRouteMatcher([
  '/user/organization-selector(.*)',
  '/user/orgid/(.*)',
  '/dashboard',
  '/dashboard/(.*)'
])

// 限制权限访问的路由
const isTenantAdminRoute = createRouteMatcher([
  '/admin/(.*)/memberships',
  '/admin/(.*)/domain'
])

/**
 * 没有配置权限相关功能的返回
 * @param req
 * @param ev
 * @returns
 */
// eslint-disable-next-line @typescript-eslint/require-await, @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars
const noAuthMiddleware = async (req: NextRequest, ev: any) => {
  // 如果没有配置 Clerk 相关环境变量，返回一个默认响应或者继续处理请求
  if (BLOG['UUID_REDIRECT']) {
    let redirectJson: Record<string, string> = {}
    try {
      const response = await fetch(`${req.nextUrl.origin}/redirect.json`)
      if (response.ok) {
        redirectJson = (await response.json()) as Record<string, string>
      }
    } catch (err) {
      console.error('Error fetching static file:', err)
    }
    let lastPart = getLastPartOfUrl(req.nextUrl.pathname) as string
    if (checkStrIsNotionId(lastPart)) {
      lastPart = idToUuid(lastPart)
    }
    if (lastPart && redirectJson[lastPart]) {
      const redirectToUrl = req.nextUrl.clone()
      redirectToUrl.pathname = '/' + redirectJson[lastPart]
      console.log(
        `redirect from ${req.nextUrl.pathname} to ${redirectToUrl.pathname}`
      )
      return NextResponse.redirect(redirectToUrl, 308)
    }
  }
  return NextResponse.next()
}
/**
 * 鉴权中间件
 */
const authMiddleware = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
  ? clerkMiddleware((auth, req) => {
      const { userId } = auth()
      // 处理 /dashboard 路由的登录保护
      if (isTenantRoute(req)) {
        if (!userId) {
          // 用户未登录，重定向到 /sign-in
          const url = new URL('/sign-in', req.url)
          url.searchParams.set('redirectTo', req.url) // 保存重定向目标
          return NextResponse.redirect(url)
        }
      }

      // 处理管理员相关权限保护
      if (isTenantAdminRoute(req)) {
        auth().protect(has => {
          return (
            has({ permission: 'org:sys_memberships:manage' }) ||
            has({ permission: 'org:sys_domains_manage' })
          )
        })
      }

      // 默认继续处理请求
      return NextResponse.next()
    })
  : noAuthMiddleware


/**
 * 蜘蛛监测（2026-12-14 加入）：识别爬虫 UA 并输出结构化日志，
 * 由本地采集脚本定时拉取 Vercel 运行日志汇总。只记录不拦截。
 */
const SPIDER_PATTERNS: Array<[string, RegExp]> = [
  ['Googlebot', /Googlebot/i],
  ['Google-Extended', /Google-Extended/i],
  ['GPTBot', /GPTBot/i],
  ['OAI-SearchBot', /OAI-SearchBot/i],
  ['ChatGPT-User', /ChatGPT-User/i],
  ['ClaudeBot', /ClaudeBot|Claude-SearchBot|anthropic-ai/i],
  ['PerplexityBot', /PerplexityBot|Perplexity-User/i],
  ['Bingbot', /bingbot/i],
  ['Baiduspider', /Baiduspider/i],
  ['Bytespider', /Bytespider/i],
  ['Sogou', /Sogou web spider|Sogou inst spider/i],
  ['360Spider', /360Spider|HaosouSpider/i],
  ['YisouSpider', /YisouSpider/i],
  ['YandexBot', /YandexBot/i],
  ['DuckDuckBot', /DuckDuckBot/i],
  ['Applebot', /Applebot/i],
  ['Amazonbot', /Amazonbot/i],
  ['Meta-ExternalAgent', /meta-externalagent|facebookexternalhit/i],
  ['CCBot', /CCBot/i],
  ['cohere-ai', /cohere-ai/i],
  ['Diffbot', /Diffbot/i],
  ['YouBot', /YouBot/i],
  ['SemrushBot', /SemrushBot/i],
  ['AhrefsBot', /AhrefsBot/i],
  ['MJ12bot', /MJ12bot/i],
  ['DotBot', /DotBot/i],
  ['PetalBot', /PetalBot/i],
  ['GenericBot', /bot|crawler|spider|slurp/i]
]


const recordSpiderToRedis = (bot: string, path: string, ts: string) => {
  try {
    const url =
      process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL
    const token =
      process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN
    if (!url || !token) return
    const day = ts.slice(0, 10)
    const commands = [
      ['HINCRBY', 'spider:total', bot, '1'],
      ['HINCRBY', `spider:day:${day}`, bot, '1'],
      ['HSET', 'spider:last', bot, ts],
      ['LPUSH', 'spider:recent', JSON.stringify({ bot, path, ts })],
      ['LTRIM', 'spider:recent', '0', '499']
    ]
    // fire-and-forget，不阻塞响应
    fetch(`${url}/pipeline`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(commands)
    }).catch(() => {})
  } catch {
    // 监测失败不影响正常访问
  }
}

const logSpiderVisit = (req: NextRequest) => {
  try {
    const ua = req.headers.get('user-agent') || ''
    if (!ua) return
    for (const [name, pattern] of SPIDER_PATTERNS) {
      if (pattern.test(ua)) {
        const ts = new Date().toISOString()
        console.log(
          'SPIDER_VISIT ' +
            JSON.stringify({
              bot: name,
              path: req.nextUrl.pathname,
              ua: ua.slice(0, 200),
              ts
            })
        )
        recordSpiderToRedis(name, req.nextUrl.pathname, ts)
        return
      }
    }
  } catch {
    // 监测失败不影响正常访问
  }
}

const spiderMiddleware = async (req: NextRequest, ev: any) => {
  logSpiderVisit(req)
  return authMiddleware(req, ev)
}

export default spiderMiddleware

