import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { email, linkedin } from '../profile'
export default function Contact() {
  const [status, set] = useState('')
  async function send(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    if (Object.values(data).some((value) => !value.trim()))
      return set('Please complete every field.')
    set('Sending…')
    try {
      await emailjs.send(
        'service_i2on3ve',
        'template_34n5sn5',
        data,
        'pEpnKGOv79-QTg_G6',
      )
      form.reset()
      set('Message sent. Thank you!')
    } catch {
      set('Couldn’t send your message. Try again or email me directly.')
    }
  }
  return (
    <section id="contact">
      <div className="wrap split">
        <div>
          <h2>Get in Touch</h2>
          <p>Have a question about my work or an idea for a project?</p>
          <a href={'mailto:' + email}>{email}</a>
          <br />
          <a href={linkedin}>LinkedIn ↗</a>
        </div>
        <form onSubmit={send}>
          {[
            ['Name', 'from_name'],
            ['Email', 'from_email'],
            ['Subject', 'subject'],
          ].map(([label, key]) => (
            <label key={key}>
              {label}
              <input
                required
                name={key}
                type={label === 'Email' ? 'email' : 'text'}
              />
            </label>
          ))}
          <label>
            Message
            <textarea required rows="5" name="message" />
          </label>
          <button className="button primary" disabled={status === 'Sending…'}>
            Send Message
          </button>
          <div role="status">{status}</div>
        </form>
      </div>
    </section>
  )
}
