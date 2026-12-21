/** Avatar and name, with an optional second line and link: <PersonCell :name="u.name" :avatar="u.photo" :sub="u.email" :to="`/users/${u.id}`" /> */
import { type RouteLocationRaw } from 'vue-router';
type __VLS_Props = {
    name?: string | null;
    avatar?: string | null;
    sub?: string | null;
    to?: RouteLocationRaw | null;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
