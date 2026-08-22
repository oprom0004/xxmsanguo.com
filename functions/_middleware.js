const OUYI_HOSTS = new Set(['ox.xxmsanguo.com', 'ouyi.xxmsanguo.com'])
const MAIN_HOSTS = new Set(['xxmsanguo.com', 'www.xxmsanguo.com'])

const ouyiRoutes = new Map([
  ['/', '/ouyi'],
  ['/anzhuo', '/ouyi/anzhuo'],
  ['/ios', '/ouyi/ios'],
  ['/pc', '/ouyi/pc'],
])

export async function onRequest(context) {
  const url = new URL(context.request.url)
  const host = url.hostname.toLowerCase()

  // 1. 无论是 ox.xxmsanguo.com 还是原 ouyi.xxmsanguo.com，均能无缝访问欧易页面
  if (OUYI_HOSTS.has(host)) {
    const assetPath = ouyiRoutes.get(url.pathname)

    if (assetPath) {
      const assetUrl = new URL(context.request.url)
      assetUrl.pathname = assetPath
      return context.env.ASSETS.fetch(new Request(assetUrl, context.request))
    }
  }

  // 2. 主站访问 /ouyi 路径时，301 重定向统一跳转至新的安全二级域名 ox.xxmsanguo.com
  if (MAIN_HOSTS.has(host) && (url.pathname === '/ouyi' || url.pathname.startsWith('/ouyi/'))) {
    const target = new URL('https://ox.xxmsanguo.com/')
    target.pathname = url.pathname.replace(/^\/ouyi\/?/, '/') || '/'
    target.search = url.search
    return Response.redirect(target.toString(), 301)
  }

  return context.next()
}
