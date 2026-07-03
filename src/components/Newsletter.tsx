"use client";

import { useId, useState } from "react";
import { ArrowIcon } from "./icons";

export default function Newsletter() {
  const id = useId();
  const [done, setDone] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      className="w-full max-w-md"
    >
      <label htmlFor={id} className="mb-2 block text-sm text-white/70">
        Slow news from the cliff — a few notes a year, never more.
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          type="email"
          required
          placeholder="you@email.com"
          disabled={done}
          className="min-w-0 flex-1 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-white placeholder:text-white/50 transition-colors focus:border-white/60"
        />
        <button
          type="submit"
          disabled={done}
          className="flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ocean-deep transition-all duration-200 hover:bg-sky-soft disabled:opacity-70"
        >
          {done ? "Joined" : "Join"}
          {!done && <ArrowIcon className="h-4 w-4" />}
        </button>
      </div>
      {done && (
        <p aria-live="polite" className="mt-2 text-sm text-sky-soft">
          You’re on the list — see you by the sea.
        </p>
      )}
    </form>
  );
}
