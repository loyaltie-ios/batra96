import './contact.css';
import {telegramContact} from '../contact.js';

export default function ContactSection() {
 return (
  <section className="contact-cta" id="contact" aria-labelledby="contact-title">
   <div className="contact-cta-icon" aria-hidden="true">
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
     <path d="M6.4 10.7a8 8 0 1 1 14.7 4.1l.8 4.3-4.3-.8a8 8 0 0 1-4.2 1.1" />
     <path d="M7.7 11a5.4 5.4 0 0 0-4.8 7.9l-.6 3 3-.6A5.4 5.4 0 1 0 7.7 11Z" />
    </svg>
   </div>
   <h2 id="contact-title">
    <span className="contact-title-desktop">
     <em>Если вам близок наш подход&nbsp;—</em>{' '}
     <span>давайте знакомиться</span>
    </span>
    <span className="contact-title-mobile">
     <em>Если вам близок наш</em>{' '}
     <span><em>подход&nbsp;—</em> давайте</span>{' '}
     <span>знакомиться</span>
    </span>
   </h2>
   <p>Покажем больше работ, расскажем о себе и обсудим проект</p>
   <a className="primary contact-cta-link" href={telegramContact}>Вернуться в диалог</a>
  </section>
 );
}
