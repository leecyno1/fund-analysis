export const name = 'newma-fund-research'
const route = '/newma-fund-research/health'
const manifest = 'http://127.0.0.1:3000/.well-known/newma-desk-suite.json'
const health = 'http://127.0.0.1:8005/api/health'

async function getJson(url) {
  const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(6000) })
  if (!response.ok) {
    await response.body?.cancel()
    throw new Error('Service unavailable')
  }
  return response.json()
}

async function checkConnection(req, res) {
  if (req.url !== route) {
    res.writeHead(404).end()
    return
  }
  if (req.method !== 'POST') {
    res.writeHead(405, { allow: 'POST' }).end()
    return
  }
  if (req.headers['sec-fetch-site'] !== 'same-origin' || req.headers['x-newma-connection-check'] !== '1') {
    res.writeHead(403).end()
    return
  }

  let status = 503
  try {
    const [suite, api] = await Promise.all([getJson(manifest), getJson(health)])
    if (suite.id === 'professional-fund-research-suite' && api.service === 'fund-analysis-api'
        && api.status === 'ok' && api.mock_mode === false && api.database?.connected === true) status = 204
  } catch {
    status = 503
  }
  res.writeHead(status, { 'cache-control': 'no-store' }).end()
}

export function apply(ctx) {
  ctx.inject(['webServer'], child => {
    child.effect(() => child.webServer.register({
      kind: 'prefix',
      path: route,
      handler: checkConnection,
    }), 'newma-fund-research connection check')
  })
}
