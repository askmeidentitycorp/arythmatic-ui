// @vitest-environment node
import { renderToString } from 'react-dom/server'
import { expect, it } from 'vitest'
import { Drawer, Modal } from '../src/react'

it('Drawer and Modal render on the server without errors, as Next.js does first', () => {
  const html = renderToString(<>
    <Drawer open onClose={() => {}} title="Edit customer">x</Drawer>
    <Modal open onClose={() => {}} title="Rename">x</Modal>
  </>)
  // Dialogs portal in on the client only
  expect(typeof html).toBe('string')
})
