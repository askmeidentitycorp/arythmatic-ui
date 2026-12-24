import { useEffect, useRef, useState, type ReactNode } from 'react'
import { trapFocus } from '../focusTrap'
import { ArythmaticLogo, cx, MenuItems, Own, Popover, type MenuItem } from './basics'
import { PersonAvatar } from './page'
import type { Direction } from '../words'
import { AppearancePicker, useDirection, useLabels, useLink } from './theme'

export interface NavItem { label: string; icon: ReactNode; /** A path in this app */ href: string; /** Outside the app: opens a new tab */ external?: boolean; /** Unread count; 0 hides it */ badge?: number }
export interface NavSection { title?: string; items: NavItem[] }

/**
 * The frame of every app: sidebar (a drawer on phones), Appearance, the signed-in person, and the page.
 *
 *   <AppShell appName="Arythmatic Notes" storageKey="notes.collapsed" path={usePathname()} nav={nav} user={{ name, sub: 'Admin' }} userMenu={[{ key: 'out', label: 'Sign out', onClick: signOut }]}>
 * `direction` ('ltr' or 'rtl', else ThemeProvider's): 'rtl' puts the sidebar on the right.
 */
export function AppShell({ appName, storageKey, path, nav, bottomNav = [], user, userMenu, logo, direction, children }: {
  appName: string; storageKey: string; /** Where the person is: usePathname() in Next */ path: string; nav: NavSection[]; bottomNav?: NavItem[]
  user?: { name: string; sub?: string; avatar?: string | null } | null; userMenu?: MenuItem[]; logo?: (collapsed: boolean) => ReactNode; direction?: Direction; children: ReactNode
}) {
  const Link = useLink()
  const labels = useLabels()
  const inherited = useDirection()
  const dir = direction ?? inherited
  const [wantCollapsed, setWantCollapsed] = useState(false)
  const [narrow, setNarrow] = useState(false)
  const [drawer, setDrawer] = useState(false)
  useEffect(() => { try { setWantCollapsed(localStorage.getItem(storageKey) === '1') } catch { /* private mode */ } }, [storageKey])
  useEffect(() => {
    // Below 860px the sidebar is a drawer, always with labels.
    const mq = window.matchMedia('(max-width: 860px)')
    const on = () => { setNarrow(mq.matches); setDrawer(false) }
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  useEffect(() => setDrawer(false), [path])
  // The open drawer holds keyboard focus until it closes, then gives it back to the menu button.
  const menuButton = useRef<HTMLButtonElement>(null)
  const sidebar = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!drawer || !sidebar.current) return
    return trapFocus(sidebar.current, { onEscape: () => setDrawer(false), returnTo: menuButton.current })
  }, [drawer])
  const collapsed = wantCollapsed && !narrow
  function toggle() {
    setWantCollapsed(!wantCollapsed)
    try { localStorage.setItem(storageKey, wantCollapsed ? '0' : '1') } catch { /* private mode */ }
  }
  // Selected on its own page and everything under it; the longest match wins.
  const selected = [...nav.flatMap((s) => s.items), ...bottomNav].filter((n) => !n.external && (path === n.href || (n.href !== '/' && path.startsWith(`${n.href}/`)))).sort((a, b) => b.href.length - a.href.length)[0]?.href
  const brand = (small: boolean) => <Link href="/" className="brand" aria-label={appName}>{logo?.(small) ?? <span className={small ? 'mark' : 'wordmark'}><ArythmaticLogo mark={small} /></span>}</Link>
  const links = (items: NavItem[]) => items.map((n) => {
    const Tag = n.external ? 'a' : Link
    const active = !n.external && n.href === selected
    return (
      <Tag key={n.href} href={n.href} {...(n.external && { target: '_blank', rel: 'noopener' })} className={cx('item', active && 'active')} aria-current={active ? 'page' : undefined} aria-label={!collapsed ? undefined : n.badge ? `${n.label} (${n.badge})` : n.label} title={collapsed ? n.label : undefined}>
        <span className="item-icon">{n.icon}</span><span className="label ary-ellipsis">{n.label}</span>{!!n.badge && <span className="badge">{n.badge > 99 ? '99+' : n.badge}</span>}
      </Tag>
    )
  })
  const me = user && <><PersonAvatar name={user.name} src={user.avatar} size={32} /><span className="label me-text"><strong className="ary-ellipsis">{user.name}</strong>{user.sub && <span className="ary-muted ary-small ary-ellipsis">{user.sub}</span>}</span></>
  return (
    <div className={cx('ary-shell', collapsed && 'collapsed', drawer && 'open')} dir={dir} onKeyDown={(e) => { if (e.key === 'Escape') setDrawer(false) }}>
      <header className="mobile-bar"><button ref={menuButton} type="button" className="icon-btn" aria-label={labels.openMenu} aria-expanded={drawer} onClick={() => setDrawer(true)}><Own name="menu" /></button>{brand(false)}</header>
      {drawer && <button type="button" className="scrim" tabIndex={-1} aria-label={labels.closeMenu} onClick={() => setDrawer(false)} />}
      <aside ref={sidebar} className="sidebar">
        <div className="top">{brand(collapsed)}<button type="button" className="icon-btn collapse" aria-label={collapsed ? labels.expandSidebar : labels.collapseSidebar} onClick={toggle}><Own name={collapsed ? 'panelLeftOpen' : 'panelLeftClose'} /></button></div>
        <nav className="nav" aria-label={labels.mainNavigation}>{nav.map((s, i) => <div key={i} className="group">{s.title && <div className="section"><span className="label">{s.title}</span></div>}{links(s.items)}</div>)}</nav>
        <div className="bottom">
          <Popover side={narrow ? 'top' : 'end'} trigger={(p) => <button type="button" className={cx('item', p['aria-expanded'] && 'active')} aria-label={labels.appearance} title={collapsed ? labels.appearance : undefined} {...p}><Own name="palette" className="item-icon" /><span className="label">{labels.appearance}</span></button>}>{() => <AppearancePicker />}</Popover>
          {links(bottomNav)}
          {user && (userMenu?.length
            ? <Popover side="top" menu={user.name} trigger={(p) => <button type="button" className="me" aria-label={collapsed ? user.name : undefined} {...p}>{me}</button>}>{(close) => <MenuItems items={userMenu} close={close} />}</Popover>
            : <div className="me">{me}</div>)}
        </div>
      </aside>
      <main className="main">{children}</main>
    </div>
  )
}
