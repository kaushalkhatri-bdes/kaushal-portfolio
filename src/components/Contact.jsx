import { useState } from 'react';
import { Mail, Phone } from 'lucide-react';
import { profile } from '../data/portfolio';
import { createDraftUrl } from '../data/contact';
import { Reveal, SectionTitle, Socials } from './Layout';

const fields = [
  { name: 'name', label: 'Name', placeholder: 'Your name', autoComplete: 'name', maxLength: 100 },
  { name: 'email', label: 'Email', placeholder: 'you@example.com', autoComplete: 'email', type: 'email', maxLength: 254 },
  { name: 'subject', label: 'Subject', placeholder: 'What’s on your mind?', maxLength: 140 },
  { name: 'message', label: 'Message', placeholder: 'Tell me a little about it…', maxLength: 1200 },
];

export default function Contact() {
  const [feedback, setFeedback] = useState('');
  function send(event) {
    event.preventDefault();
    const form = event.currentTarget;
    for (const { name } of fields) {
      const field = form.elements.namedItem(name);
      field.setCustomValidity(field.value.trim() ? '' : 'Please fill in this field.');
    }
    if (!form.reportValidity()) return;
    setFeedback('Your draft is ready. Review and send it in your email app.');
    window.location.href = createDraftUrl(new FormData(form));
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
        if (feedback) setFeedback('');
      }} aria-describedby="form-note">
        {fields.map(({ name, label, ...props }) => <label key={name} className={`field field-${name}`}>
          <span>{label}</span>
          {name === 'message' ? <textarea name={name} rows="5" required {...props} /> : <input name={name} required {...props} />}
        </label>)}
        <div className="form-actions"><button type="submit" className="button button-primary"><Mail size={17} aria-hidden="true" /> Send Message</button><p id="form-note">Opens a draft in your email app.</p></div>
        <p className="form-feedback" role="status">{feedback}</p>
      </form>
    </Reveal>
  </section>;
}
