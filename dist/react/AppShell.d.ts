import { type ReactNode } from 'react';
import { type MenuItem } from './basics';
import type { Direction } from '../words';
export interface NavItem {
    label: string;
    icon: ReactNode; /** A path in this app */
    href: string; /** Outside the app: opens a new tab */
    external?: boolean; /** Unread count; 0 hides it */
    badge?: number;
}
export interface NavSection {
    title?: string;
    items: NavItem[];
}
/**
 * The frame of every app: sidebar (a drawer on phones), Appearance, the signed-in person, and the page.
 *
 *   <AppShell appName="Arythmatic Notes" storageKey="notes.collapsed" path={usePathname()} nav={nav} user={{ name, sub: 'Admin' }} userMenu={[{ key: 'out', label: 'Sign out', onClick: signOut }]}>
 * `direction` ('ltr' or 'rtl', else ThemeProvider's): 'rtl' puts the sidebar on the right.
 */
export declare function AppShell({ appName, storageKey, path, nav, bottomNav, user, userMenu, logo, direction, children }: {
    appName: string;
    storageKey: string; /** Where the person is: usePathname() in Next */
    path: string;
    nav: NavSection[];
    bottomNav?: NavItem[];
    user?: {
        name: string;
        sub?: string;
        avatar?: string | null;
    } | null;
    userMenu?: MenuItem[];
    logo?: (collapsed: boolean) => ReactNode;
    direction?: Direction;
    children: ReactNode;
}): import("react").JSX.Element;
