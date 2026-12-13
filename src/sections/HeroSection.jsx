import {telegramContact} from '../contact.js';
import './hero-layers.css';
export default function HeroSection({ heroTarget = 'для ЖК «Название»', isKp = false }) {
  const entity = isKp ? 'КП' : 'ЖК';
  return <div className="hero-wrap hero-editable">
    <div className="hero-structure-lines" aria-hidden="true"><i/><i/></div>
    <nav aria-label="Batra"><img src="/assets/figma/batra-logo.svg" alt="Batra" width="114" height="22"/></nav>
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title"><em>Предложение<span className="hero-mobile-break"/> на разработку<br className="hero-title-break"/> сайта </em><span className="hero-title-ink">{heroTarget}</span></h1>
        <p className="hero-description"><span>{`Покажем преимущества вашего ${entity} и выстроим путь до заявки. `}</span><span className="ink">Возьмём на себя тексты, дизайн, визуал и запуск сайта</span></p>
        <div className="actions"><a className="primary" href={telegramContact}>{`Обсудить ${entity}`}</a><a className="secondary" href="#work">Посмотреть кейсы</a></div>
      </div>
      <picture className="hero-art"><source media="(max-width:640px)" srcSet="/assets/figma/hero-materials-mobile-3x.webp"/><img src="/assets/figma/hero-materials.png" alt="" width="339" height="370" fetchPriority="high"/></picture>
    </section>
    <div className="stats"><div><h3>21 день</h3><small>при готовых материалах</small></div><div><h3>Tilda или код</h3><small>под задачу проекта</small></div><div><h3>По договору</h3><small>этапы и смета</small></div></div>
  </div>;
}
