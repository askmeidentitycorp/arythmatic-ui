import { reactive } from 'vue'
import { words } from './words'

/** Words the components say on their own. In a translated app: `Object.assign(labels, { retry: t('common.retry') })`, again on each language change. */
export const labels = reactive({ ...words })
