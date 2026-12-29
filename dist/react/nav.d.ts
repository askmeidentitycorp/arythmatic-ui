import { type ReactNode } from 'react';
export interface BreadcrumbItem {
    label: string; /** Leave out on the last one: it is the page you are on */
    href?: string;
}
/**
 * Where a page sits: Courses › Zero Trust › Lesson 3. The last item is this page. On phones the middle ones fold into "…", which opens them.
 * Give it to PageHeader's `breadcrumb`.
 *
 *   <Breadcrumb items={[{ label: 'Courses', href: '/courses' }, { label: 'Zero Trust', href: '/courses/9' }, { label: 'Lesson 3' }]} />
 */
export declare function Breadcrumb({ items, label }: {
    items: BreadcrumbItem[];
    label?: string;
}): import("react").JSX.Element;
/**
 * A count or a dot on something, or on its own: unread messages, new items. 0 hides the count unless `showZero`.
 * `label` is what a screen reader hears ("5 unread"), as the number alone means little; a dot without one is decoration.
 *
 *   <Badge count={128} max={99} label="128 unread"><IconButton label="Messages" icon={…} /></Badge>   → 99+
 */
export declare function Badge({ count, max, dot, tone, showZero, label, children }: {
    count?: number;
    max?: number;
    dot?: boolean;
    tone?: 'danger' | 'brand' | 'neutral' | 'success';
    showZero?: boolean;
    label?: string;
    children?: ReactNode;
}): import("react").JSX.Element;
