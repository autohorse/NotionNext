// 蜘蛛监测统计接口：GET /api/spider-stats?key=<SPIDER_STATS_KEY>&days=7
// 返回各蜘蛛累计/近N天计数、最后访问时间、最近访问样本
export default async function handler(req, res) {
  const key = process.env.SPIDER_STATS_KEY
  if (!key || req.query.key !== key) {
    return res.status(401).json({ error: 'unauthorized' })
  }
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN
  if (!url || !token) {
    return res.status(500).json({ error: 'redis not configured' })
  }
  const days = Math.min(parseInt(req.query.days || '7', 10) || 7, 30)
  const dayKeys = []
  for (let i = 0; i < days; i++) {
    const d = new Date(Date.now() - i * 86400000)
    dayKeys.push('spider:day:' + d.toISOString().slice(0, 10))
  }
  const commands = [
    ['HGETALL', 'spider:total'],
    ['HGETALL', 'spider:last'],
    ...dayKeys.map(k => ['HGETALL', k]),
    ['LRANGE', 'spider:recent', '0', '99']
  ]
  const resp = await fetch(`${url}/pipeline`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(commands)
  })
  const data = await resp.json()
  const toObj = arr => {
    const o = {}
    if (Array.isArray(arr)) {
      for (let i = 0; i < arr.length; i += 2) o[arr[i]] = arr[i + 1]
    }
    return o
  }
  const byDay = {}
  dayKeys.forEach((k, i) => {
    byDay[k.slice(11)] = toObj(data[2 + i]?.result)
  })
  const recent = (data[2 + days]?.result || []).map(s => {
    try {
      return JSON.parse(s)
    } catch {
      return s
    }
  })
  return res.status(200).json({
    total: toObj(data[0]?.result),
    last: toObj(data[1]?.result),
    byDay,
    recent
  })
}
