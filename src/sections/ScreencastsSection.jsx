import Typography, {MobileCopy} from '../components/Typography.jsx';

export default function ScreencastsSection({isKp = false}) {
 const entity = isKp ? 'КП' : 'ЖК';
 return (
  <section id="screencasts">
   <header className="section-head">
    <h2><em><Typography text="Каждый этап работы" /></em>{' '}<br /><Typography text="отправляем скринкастом" /></h2>
    <p>
     <Typography
      text="Посмотрите фрагмент нашей презентации сайта «Белый Медведь»"
      mobileLines={['Посмотрите фрагмент нашей презентации', 'сайта «Белый Медведь»']}
     />
    </p>
   </header>
   <div className="panel">
    <div className="screencast">
     <iframe
      src="https://kinescope.io/embed/2u1xyhQMookhCssjDSZiuo?playsinline=1&preload=1"
      title="Фрагмент презентации сайта «Белый Медведь»"
      loading="lazy"
      allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
      allowFullScreen
     />
    </div>
    <article className="screencast-info">
     <h3>
      <em><Typography text="Так же будем показывать" /></em>{' '}<br />
      <Typography text={`работу над вашим ${entity}`} />
     </h3>
     <p data-node-id="280:9218">
      <MobileCopy lines={['с пояснениями к структуре,', 'визуалу и готовому сайту']}>
       <Typography text="с пояснениями к структуре, " /><br />
       <Typography text="визуалу и готовому сайту" />
      </MobileCopy>
     </p>
    </article>
   </div>
  </section>
 );
}
