"use client";

import { useState } from "react";
import { store } from "@/lib/store";
import ui from "../ui.module.css";
import s from "./home.module.css";

export function Newsletter() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <section className={s.newsWrap} aria-labelledby="news-title">
      <div className={s.news}>
        <h2 id="news-title" className={s.h2News}>
          Restocks &amp; drops, <em className={ui.serif}>first.</em>
        </h2>
        <form
          className={s.newsForm}
          onSubmit={(e) => {
            e.preventDefault();
            setSubscribed(true);
          }}
        >
          <label htmlFor="sera-email" className={s.newsLabel} aria-live="polite">
            {subscribed
              ? `Thanks — you’re on the list.${store.demo ? " (Demo only: nothing was sent.)" : ""}`
              : "Email address — once a fortnight, never more."}
          </label>
          <div className={s.newsField}>
            <input
              id="sera-email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              className={s.newsInput}
            />
            <button type="submit" className={s.newsBtn}>
              Subscribe
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
