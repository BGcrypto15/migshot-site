import "./Financing.css";
import { SHOP } from "../data/shop";
import { TextIcon, PhoneIcon } from "./icons/Icons";

// Payment plans through Sunbit. Keep claims to what Sunbit itself states:
// soft credit check to see options, quick application, no penalty for paying
// early. Never promise approval, a rate, or a down payment amount.
const STEPS = [
  {
    title: "Get your price",
    body: "We look at the damage and give you a number before any work starts.",
  },
  {
    title: "Apply on your phone",
    body: "Takes about a minute at the shop. You see your plan options right away.",
  },
  {
    title: "Pick a plan",
    body: "Sunbit pays us. You pay Sunbit back in monthly payments.",
  },
];

const POINTS = [
  "Soft credit check, won't hurt your score",
  "Answer in seconds",
  "Pay it off early, no penalty",
];

function Financing() {
  return (
    <section id="financing" className="financing section">
      <div className="container">
        <div className="financing__panel">
          <div className="financing__intro">
            <p className="eyebrow glow-text">Payment plans</p>
            <h2>
              Fix it now.
              <span className="financing__h2-accent"> Pay over time.</span>
            </h2>
            <p className="section-lead">
              We take <strong className="financing__brand">Sunbit</strong>. Don't
              drive around with a smashed bumper because the whole bill can't
              come out of one paycheck. Split it into monthly payments and get
              the car done now.
            </p>

            <ul className="financing__points">
              {POINTS.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>

            <div className="financing__actions">
              {SHOP.sunbitApplyUrl ? (
                <a
                  href={SHOP.sunbitApplyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  See what you qualify for
                </a>
              ) : (
                <a href={SHOP.smsHref} className="btn btn--primary">
                  <TextIcon size={20} /> Text us about a payment plan
                </a>
              )}
              <a href={SHOP.phoneHref} className="btn btn--outline">
                <PhoneIcon size={20} /> Call {SHOP.phoneDisplay}
              </a>
            </div>
          </div>

          <ol className="financing__steps">
            {STEPS.map((s, i) => (
              <li className="financing-step" key={s.title}>
                <span className="financing-step__num" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <p className="financing__fine">
          Payment plans are offered through Sunbit and are subject to approval.
          Not everyone qualifies. Your plan options, rate, and any payment due
          at checkout depend on your application.
        </p>
      </div>
    </section>
  );
}

export default Financing;
