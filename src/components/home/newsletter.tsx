"use client";

import { useState } from "react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section className="py-[120px]">
      <div className="max-w-3xl mx-auto px-5 text-center">
        <h2 className="text-display-lg text-(--color-primary) mb-6">
          Join the Registry
        </h2>
        <p className="text-body-lg text-(--color-on-surface-variant) mb-12">
          Receive exclusive access to new collections, design insights, and
          private gallery events.
        </p>

        {submitted ? (
          <p className="text-body-lg text-(--color-secondary)">
            Thank you for joining the registry.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col md:flex-row gap-4 items-end"
          >
            <div className="flex-1 w-full text-left">
              <label className="text-label-caps text-(--color-primary) mb-2 block">
                EMAIL ADDRESS
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full bg-transparent border-b border-(--color-outline) focus:border-(--color-primary) transition-colors py-3 focus:outline-none px-0 placeholder:text-(--color-outline-variant) text-body-md"
              />
            </div>
            <button
              type="submit"
              className="w-full md:w-auto px-12 py-4 bg-(--color-primary) text-(--color-on-primary) text-label-caps hover:bg-(--color-on-surface-variant) transition-colors"
            >
              SUBSCRIBE
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
