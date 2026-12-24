// @vitest-environment node
import { renderToString } from 'react-dom/server'
import { expect, it } from 'vitest'
import { Checkbox, Drawer, Modal, RadioGroup, Switch, Tabs } from '../src/react'

it('the overlays and form controls render on the server, as Next.js does first', () => {
  const html = renderToString(<>
    <Drawer open onClose={() => {}} title="Edit customer">x</Drawer>
    <Modal open onClose={() => {}} title="Rename">x</Modal>
    <Tabs label="Sections" tabs={[{ value: 'a', label: 'Details', content: 'Details panel' }]} />
    <Checkbox label="Email me a copy" /><Switch label="Notify me" defaultChecked />
    <RadioGroup label="Billing" defaultValue="m" options={[{ value: 'm', label: 'Monthly' }]} />
  </>)
  // Dialogs portal in on the client only; the controls are in the first HTML
  for (const text of ['Details panel', 'Email me a copy', 'Notify me', 'Monthly', 'role="switch"', 'aria-checked="true"']) expect(html).toContain(text)
})
