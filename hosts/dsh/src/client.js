window.__ModuleLoader__.load({
  id: 'newma-fund-research-dsh',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const panelId = 'newma-fund-research'
    const origin = 'http://127.0.0.1:3000'
    const views = [
      ['/discover', '找基金'],
      ['/recommendations', '同类候选'],
      ['/compare', '基金比较'],
    ]

    function WorkspacePanel() {
      const [status, setStatus] = React.useState('')

      async function checkConnection() {
        setStatus('正在检查本机服务…')
        try {
          const response = await fetch('/newma-fund-research/health', {
            method: 'POST',
            headers: { 'X-Newma-Connection-Check': '1' },
            cache: 'no-store',
            signal: AbortSignal.timeout(7500),
          })
          if (!response.ok) throw new Error('Service unavailable')
          setStatus('已连接基金研究应用和基金数据库。')
        } catch {
          setStatus('无法连接本机服务。请确认基金研究前端（3000）和后端（8005）已启动，再重试。')
        }
      }

      return h('section', {
        'aria-labelledby': panelId + '-title',
        style: { padding: '24px', overflow: 'auto', overflowWrap: 'anywhere', color: 'var(--dsw-alias-label-primary)' },
      },
      h('h1', { id: panelId + '-title' }, '基金研究'),
      h('p', null, '先启动本机服务（' + origin + '）。工作区在新标签页打开。'),
      h('button', { type: 'button', onClick: checkConnection, disabled: status === '正在检查本机服务…' }, '检查连接'),
      h('p', { role: 'status' }, status),
      h('nav', { 'aria-label': '基金研究工作区' },
        h('ul', { style: { display: 'grid', gap: '12px', paddingInlineStart: '24px' } },
          views.map(([path, label]) => h('li', { key: path },
            h('a', {
              href: origin + path,
              target: '_blank',
              rel: 'noopener noreferrer',
              style: { color: 'var(--dsw-alias-label-primary)', textDecoration: 'underline' },
            }, label))))))
    }

    function SidebarIcon() {
      return h('span', { 'aria-hidden': true, style: { fontSize: '0.9em' } }, '基')
    }

    function apply(ctx) {
      const removeSidebar = ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
        name: 'sidebar.panellist', id: panelId, order: 18, label: '基金研究',
      }, SidebarIcon))
      const removePanel = ctx.slots.inject('main', () => ctx.slots.register({
        name: 'main', key: panelId,
      }, WorkspacePanel))

      return () => {
        if (typeof removePanel === 'function') removePanel()
        if (typeof removeSidebar === 'function') removeSidebar()
      }
    }

    const inject = ['slots']
    apply.inject = inject
    return { apply, inject }
  },
})
