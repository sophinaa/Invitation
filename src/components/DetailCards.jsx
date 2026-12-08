import { EVENT } from "../event.js";

const TBA = "To be announced";

function detailItems() {
  const daysLeft = Math.max(0, Math.ceil((EVENT.date - Date.now()) / 86400000));
  return [
    { kicker: "Date", title: EVENT.dateText, note: `${EVENT.day} · ${daysLeft} days to go` },
    { kicker: "Time", title: EVENT.time, note: EVENT.day },
    { kicker: "Location", title: EVENT.area, note: EVENT.address },
    {
      kicker: "Contact",
      title: EVENT.contact,
      note: EVENT.contact === TBA ? "We’ll update this once it’s confirmed." : "",
    },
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
            <dd className="detail-title">{item.title}</dd>
            {item.note && <dd className="detail-note">{item.note}</dd>}
          </div>
        ))}
      </dl>
    </section>
  );
}
