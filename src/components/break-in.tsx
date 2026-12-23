"use client";

import { useState } from "react";

type Order = { who: string; item: string; address: string; card: string };

const MINE = 1042;

/* Made-up people and orders. */
const ORDERS: Record<number, Order> = {
  1038: { who: "Pieter V.", item: "Garden hose, 30 m", address: "8 Example Street, Paarl", card: "ending 7714" },
  1039: { who: "Ayesha M.", item: "Two school blazers", address: "21 Sample Road, Overport", card: "ending 0926" },
  1040: { who: "Sibusiso D.", item: "Blood pressure monitor", address: "5 Example Avenue, Umlazi", card: "ending 3380" },
  1041: { who: "Nomsa K.", item: "Engagement ring, size N", address: "14 Sample Lane, Pinetown", card: "ending 5591" },
  1042: { who: "You", item: "Desk lamp, blue", address: "Your address", card: "ending 1207" },
  1043: { who: "Craig T.", item: "Home safe, small", address: "33 Example Close, Ballito", card: "ending 8462" },
  1044: { who: "Lerato P.", item: "Baby monitor", address: "2 Sample Crescent, Westville", card: "ending 4175" },
};

export default function BreakIn() {
  const [typed, setTyped] = useState(String(MINE));
  const [fixed, setFixed] = useState(false);

  const id = Number(typed);
  const order = ORDERS[id];
  const mine = id === MINE;
  const state = mine ? "mine" : fixed ? "safe" : order ? "leak" : "empty";

  const verdict = {
    mine: "This is your own order. Now change the number in the address bar.",
    leak: `You’re reading ${order?.who ?? "someone"}’s order. You didn’t need a password.`,
    safe: "Blocked. The shop now checks whose order it is before it shows anything.",
    empty: "No order with that number. Try one close to your own.",
  }[state];

  const step = (by: number) => setTyped(String((Number.isFinite(id) && id ? id : MINE) + by));

  return (
    <div className="breakin">
      <div className="stack" style={{ ["--stack" as string]: "1.5rem" }}>
        <h2 className="head">Try it. Break into this shop.</h2>
        <p className="lede soft">
          You bought a lamp, and your order number is in the address bar. Change it by one and see what happens.
        </p>
        <p className="text soft">
          It&rsquo;s one of the first things I look for, because nothing looks broken. The page works, and it
          works for everyone.
        </p>
        <fieldset className="switch">
          <legend className="skip-link">Shop security</legend>
          <label>
            <input type="radio" name="hole" checked={!fixed} onChange={() => setFixed(false)} />
            Before I test it
          </label>
          <label>
            <input type="radio" name="hole" checked={fixed} onChange={() => setFixed(true)} />
            After the fix
          </label>
        </fieldset>
      </div>

      <div className="browser">
        <div className="browser__bar">
          <button type="button" className="browser__step" onClick={() => step(-1)} aria-label="Previous order number">
            &minus;
          </button>
          <div className="browser__url">
            <span>shop.example/orders/</span>
            <input
              aria-label="Order number"
              inputMode="numeric"
              maxLength={4}
              value={typed}
              onChange={(e) => setTyped(e.target.value.replace(/\D/g, ""))}
            />
          </div>
          <button type="button" className="browser__step" onClick={() => step(1)} aria-label="Next order number">
            +
          </button>
        </div>
        <div className="browser__page">
          {state === "safe" ? (
            <div className="stack">
              <p className="sub">This isn&rsquo;t your order</p>
              <p>Sign in with the account that placed it.</p>
            </div>
          ) : order ? (
            <>
              <p className="sub">Order {id}</p>
              <dl className="order">
                <div>
                  <dt>Customer</dt>
                  <dd>{order.who}</dd>
                </div>
                <div>
                  <dt>Bought</dt>
                  <dd>{order.item}</dd>
                </div>
                <div>
                  <dt>Deliver to</dt>
                  <dd>{order.address}</dd>
                </div>
                <div>
                  <dt>Paid by card</dt>
                  <dd>{order.card}</dd>
                </div>
              </dl>
            </>
          ) : (
            <p className="sub">Order not found</p>
          )}
        </div>
        <p className="verdict" data-state={state} role="status" aria-live="polite">
          {verdict}
        </p>
      </div>
    </div>
  );
}
