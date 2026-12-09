import { EVENT } from "../event.js";

// "0312 7775454" -> "+923127775454", so the link dials from abroad too.
const telHref = (phone) => `tel:+92${phone.replace(/\D/g, "").replace(/^0/, "")}`;

// Counted in Pakistan days, so it ticks over at midnight there.
function countdownText() {
  const dayPK = (t) => Math.floor((t + 5 * 3600000) / 86400000);
  const days = dayPK(EVENT.date.getTime()) - dayPK(Date.now());
  if (days > 1) return `${days} days to go`;
  if (days === 1) return "Tomorrow";
  if (days === 0) return "Today";
  return "";
}

function detailItems() {
  const countdown = countdownText();
  return [
    { kicker: "Date", title: EVENT.dateText, note: countdown ? `${EVENT.day} · ${countdown}` : EVENT.day },
    { kicker: "Time", title: EVENT.time, note: EVENT.day },
    { kicker: "Location", title: EVENT.area, note: EVENT.address },
    { kicker: "Contact", contacts: EVENT.contacts },
  ];
}

// The invitation details as plain text on the painting, styled like the
// names page: script headings with Baskerville details beneath.
export default function DetailCards() {
  return (
    <section className="cards" aria-label="Invitation details">
      <dl className="details-grid">
        {detailItems().map((item) => (
          <div className="detail" key={item.kicker}>
            <dt>{item.kicker}</dt>
            {item.title && <dd className="detail-title">{item.title}</dd>}
            {item.note && <dd className="detail-note">{item.note}</dd>}
            {item.contacts?.map((c) => (
              <dd className="detail-contact" key={c.phone}>
                <span className="detail-contact__name">{c.name}</span>
                <a href={telHref(c.phone)}>{c.phone}</a>
              </dd>
            ))}
          </div>
        ))}
      </dl>
    </section>
  );
}
