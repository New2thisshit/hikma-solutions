import type { Offer } from "@/lib/site";
import { whatsappLink } from "@/lib/site";
import { A } from "./ui";

export default function OfferDetail({ offer, as: Heading = "h2" }: { offer: Offer; as?: "h2" | "h3" }) {
  return (
    <article id={offer.slug} className="offer">
      <div className="stack">
        <Heading className="head">{offer.name}</Heading>
        <p className="offer__price">
          {offer.price}
          <br />
          <span className="soft">{offer.timeline}</span>
        </p>
        <p className="text">{offer.summary}</p>
        <A className="btn btn--line" href={whatsappLink(offer.ask)}>
          WhatsApp me about this
        </A>
      </div>
      <div>
        <p className="sub">What you get</p>
        <ul className="ticks" style={{ marginTop: "0.75rem" }}>
          {offer.includes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
