import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { CircleAlert, CircleCheck, LoaderCircle, Mail, Phone } from 'lucide-react';
import { profile } from '../data/portfolio';
import { Reveal, SectionTitle, Socials } from './Layout';

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();
const emailJsReady = Boolean(
  serviceId && serviceId !== 'your_service_id' &&
  templateId && templateId !== 'your_template_id' &&
  publicKey && publicKey !== 'your_public_key'
);

const fields = [
  { name: 'user_name', label: 'Name', placeholder: 'Your name', autoComplete: 'name', maxLength: 100 },
  { name: 'user_email', label: 'Email', placeholder: 'you@example.com', autoComplete: 'email', type: 'email', maxLength: 254 },
  { name: 'subject', label: 'Subject', placeholder: 'What’s on your mind?', maxLength: 140 },
  { name: 'message', label: 'Message', placeholder: 'Tell me a little about it…', maxLength: 1200 },
];

export default function Contact() {
  const pending = useRef(false);
  const [status, setStatus] = useState('idle');
  const sending = status === 'sending';

  async function send(event) {
    event.preventDefault();
    if (pending.current) return;

    const form = event.currentTarget;
    for (const { name } of fields) {
      const field = form.elements.namedItem(name);
      field.setCustomValidity(field.value.trim() ? '' : 'Please fill in this field.');
    }
    if (!form.reportValidity()) return;

    if (!emailJsReady) {
      console.error('EmailJS contact form is missing its service ID, template ID, or public key.');
      setStatus('unavailable');
      return;
    }

    pending.current = true;
    setStatus('sending');
    try {
      await emailjs.sendForm(serviceId, templateId, form, { publicKey });
      form.reset();
      setStatus('success');
    } catch (error) {
      const detail = error?.text ?? error?.message ?? String(error);
      const status = error?.status ? ` (${error.status})` : '';
      console.error(`EmailJS contact form submission failed${status}: ${detail}`, error);
      setStatus('error');
    } finally {
      pending.current = false;
    }
  }

  return <section id="contact" className="section shell contact" aria-labelledby="contact-title" tabIndex={-1}>
    <Reveal className="contact-copy">
      <SectionTitle label="Contact" id="contact-title">Have a Project in Mind? <em>Let's Talk.</em></SectionTitle>
      <p className="body-copy">I'm always interested in connecting with creative people and exploring exciting opportunities.</p>
      <div className="contact-links">
        <a href={`mailto:${profile.email}`}><Mail size={19} aria-hidden="true" />{profile.email}</a>
        <a href={profile.phoneHref}><Phone size={19} aria-hidden="true" />{profile.phone}</a>
      </div>
      <Socials email={false} />
    </Reveal>
    <Reveal delay={0.12}>
      <form className="contact-form" onSubmit={send} onInput={(event) => {
        event.target.setCustomValidity('');
        if (!pending.current && status !== 'idle') setStatus('idle');
      }}>
        {fields.map(({ name, label, ...props }) => <label key={name} className={`field field-${name}`}>
          <span>{label}</span>
          {name === 'message'
            ? <textarea name={name} rows="5" required readOnly={sending} {...props} />
            : <input name={name} required readOnly={sending} {...props} />}
        </label>)}
        <div className="form-actions">
          <button type="submit" className="button button-primary" disabled={sending} aria-busy={sending}>
            {sending ? <LoaderCircle size={17} className="send-spinner" aria-hidden="true" /> : <Mail size={17} aria-hidden="true" />}
            {sending ? 'Sending…' : 'Send Message'}
          </button>
        </div>
        <div className="form-feedback" role="status" aria-atomic="true">
          {status === 'success' && <div className="form-notice form-notice-success">
            <CircleCheck size={20} aria-hidden="true" />
            <p><strong>Message sent.</strong> Thanks for reaching out!</p>
          </div>}
        </div>
        {(status === 'error' || status === 'unavailable') && <div className="form-feedback form-notice form-notice-error" role="alert">
          <CircleAlert size={20} aria-hidden="true" />
          {status === 'unavailable'
            ? <p><strong>The contact form is temporarily unavailable.</strong> You can reach me at <a href={`mailto:${profile.email}`}>{profile.email}</a>.</p>
            : <p><strong>Couldn’t send your message.</strong> Your details are still here. Please try again or email <a href={`mailto:${profile.email}`}>{profile.email}</a>.</p>}
        </div>}
      </form>
    </Reveal>
  </section>;
}
