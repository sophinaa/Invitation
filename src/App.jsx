import { useRef } from "react";
import { useCinema } from "./useCinema.js";
import Envelope from "./components/Envelope.jsx";
import Locket from "./components/Locket.jsx";
import DetailCards from "./components/DetailCards.jsx";
import { EVENT } from "./event.js";
import { asset } from "./asset.js";

// One pinned stage; scrolling through the tall section plays the layers.
export default function App() {
  const ref = useRef(null);
  useCinema(ref);

  return (
    <main className="site-shell">
      <section className="cinema" ref={ref} aria-label="Nikkah invitation">
        <div className="stage">
          <div className="world">
            <div className="sky"></div>
            <div className="shade"></div>
            <header className="site-header">
              <span className="site-logo">Abdullah &amp; Alizea</span>
              <span className="site-date">{EVENT.dateText}</span>
            </header>
            <h1 className="hero-title">Scroll to open</h1>
            <Envelope />
            <div className="locket-panel">
              <Locket />
              <img className="monogram" src={asset("assets/monogram.png")} alt="A & A" />
            </div>
            <div className="water"></div>
          </div>

          <section className="story-panel story-panel--names" aria-label="The couple">
            <p className="bismillah" lang="ar" dir="rtl">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>
            <p className="eyebrow">Announcing the Nikkah of</p>
            <h2>
              Capt. Muhammad Abdullah Hameed
              <span className="amp">&amp;</span>
              Alizea Maqsud Ahmed
            </h2>
            <div className="when">
              <p className="when__day">{EVENT.day}</p>
              <p className="when__date">{EVENT.dateLong}</p>
              <p className="when__time">{EVENT.timeWords}</p>
            </div>
          </section>

          <DetailCards />

          <section className="closing" aria-label="Closing">
            <h2>We look forward to seeing you.</h2>
            <p lang="ar" dir="rtl">إن شاء الله</p>
          </section>
        </div>
      </section>
    </main>
  );
}
