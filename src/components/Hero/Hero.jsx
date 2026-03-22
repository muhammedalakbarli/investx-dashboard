import './Hero.scss';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="badge">YENİ: Kripto Analitika 2.0</span>
        <h1>Gələcəyin İnvestisiya <span>Platforması</span></h1>
        <p>
          InvestX ilə real vaxt rejimində bazarları izləyin, 
          professional analiz alətlərindən istifadə edərək portfelinizi böyüdün.
        </p>
        <div className="hero-btns">
          <button className="btn-primary">İndi Başla</button>
          <button className="btn-outline">Daha çox öyrən</button>
        </div>
      </div>
      <div className="hero-visual">
        <div className="abstract-shape"></div>
      </div>
    </section>
  );
};

export default Hero;