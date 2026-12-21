export const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
export const paid = [182000, 214000, 198500, 246000, 231000, 268000, 301500, 287000, 322000, 341000, 318000, 376000]
export const overdue = [22000, 18500, 31000, 12000, 27500, 19000, 24000, 41000, 16500, 21000, 38000, 12400]
export const live = [14, 18, 17, 22, 26, 24, 31, 29, 34, 38, 33, 41]
export const topics = ['Identity governance and administration', 'Zero Trust', 'Privileged access', 'Cloud security', 'Threat modelling']
export const courses = [
  { id: 1, title: 'Zero Trust Basics', topic: 'Security', status: 'Published', meta: ['Self-paced', '14 lessons'], done: 72, price: 4999, teacher: 'Asha Rao' },
  { id: 2, title: 'Privileged Access Management in Practice: from Vaulting to Just-in-Time', topic: 'Identity', status: 'Draft', meta: ['Live', '6 weeks'], done: 0, price: 18000, teacher: 'Brian Otieno' },
  { id: 3, title: 'Cloud Foundations', topic: 'Cloud', status: 'Published', meta: ['Self-paced', '22 lessons'], done: 41, price: 0, teacher: 'Chen Wei' },
  { id: 4, title: 'Threat Modelling', topic: 'Design', status: 'Published', meta: ['Live', '3 weeks'], done: 100, price: 7500, teacher: 'Elena Petrova' },
]
// A drawn picture, so the gallery needs no network
export const picture = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 300"><rect width="640" height="300" fill="#2a5580"/><circle cx="470" cy="150" r="180" fill="#3b6a8f"/><circle cx="470" cy="150" r="90" fill="#ffaa00"/></svg>')}`
export const message = '<h1>Your invoice is ready</h1><p>Hi {{name}},</p><p>Invoice <strong>INV-00012</strong> for <strong>₹12,400</strong> is due on Friday. You can pay it <a href="https://example.com">online</a>.</p><ul><li><p>Card, UPI or bank transfer</p></li><li><p>A receipt comes by email</p></li></ul>'
