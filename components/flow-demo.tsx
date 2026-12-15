"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import {
  BasketStep,
  ChooseStep,
  DetailsStep,
  DoneStep,
  GiftAidStep,
  PaymentStep,
  primaryButton,
  type Payment,
} from "@/components/flow-steps";
import { flows, giftAidSmallPrint, isRequired, requiredCount, type Mode } from "@/lib/friend-flow";

const payLabel: Record<Payment, string> = {
  idle: "Pay £120",
  processing: "Processing…",
  declined: "Try again",
  done: "",
};

export function FlowDemo() {
  const [mode, setMode] = useState<Mode>("before");
  const [index, setIndex] = useState(0);
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [giftAid, setGiftAid] = useState<boolean>(); // undefined until they choose
  const [payment, setPayment] = useState<Payment>("idle");
  const [declineNext, setDeclineNext] = useState(false);
  const moved = useRef(false);
  const reduceMotion = useReducedMotion();
  const uid = useId();

  const steps = flows[mode];
  const step = steps[index];
  const done = payment === "done";

  // Each new step sends keyboard and screen-reader focus to its heading once it's on screen.
  // Loading the page or switching version doesn't, because the visitor hasn't moved on yet.
  const focusOnArrival = useCallback((heading: HTMLHeadingElement | null) => {
    if (moved.current) heading?.focus();
  }, []);

  // The simulated payment. Nothing is sent anywhere: it's just a timer.
  useEffect(() => {
    if (payment !== "processing") return;
    const timer = setTimeout(() => {
      setPayment(declineNext ? "declined" : "done");
      setDeclineNext(false); // so "Try again" works
    }, 1400);
    return () => clearTimeout(timer);
  }, [payment, declineNext]);

  function start(nextMode: Mode, moveFocus: boolean) {
    moved.current = moveFocus;
    setMode(nextMode);
    setIndex(0);
    setValues({});
    setErrors({});
    setGiftAid(undefined);
    setPayment("idle");
  }

  function goTo(nextIndex: number) {
    moved.current = true;
    setErrors({});
    setPayment("idle");
    setIndex(nextIndex);
  }

  function isValid() {
    const found: Record<string, string> = {};
    for (const field of step.fields ?? []) {
      const value = values[field.id]?.trim();
      if (!value && isRequired(field, !!giftAid)) {
        found[field.id] = field.withGiftAid?.error ?? `Enter your ${field.label.toLowerCase()}`;
      } else if (value && field.type === "email" && !/^\S+@\S+\.\S+$/.test(value)) {
        found[field.id] = "Enter an email address like name@example.com";
      }
    }
    // Show the messages first, then move to the first problem, so screen readers read both.
    flushSync(() => setErrors(found));
    const first = Object.keys(found)[0];
    if (first) document.getElementById(`${uid}-${first}`)?.focus();
    return !first;
  }

  function next() {
    if (payment === "processing" || !isValid()) return;
    if (step.kind === "payment") setPayment("processing");
    else goTo(index + 1);
  }

  function fillExample() {
    const needed = (step.fields ?? []).filter((field) => isRequired(field, !!giftAid));
    setValues((prev) => ({ ...prev, ...Object.fromEntries(needed.map((field) => [field.id, field.example])) }));
    setErrors({});
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
      <div>
        <div role="group" aria-label="Choose a version" className="inline-flex rounded-full border border-white/20 p-1">
          {(["before", "after"] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={mode === option}
              onClick={() => option !== mode && start(option, false)}
              className={`relative rounded-full px-6 py-2 font-medium ${mode === option ? "text-ink" : "hover:text-white"}`}
            >
              {mode === option && (
                <motion.span
                  layoutId="selected-version"
                  className="absolute inset-0 rounded-full bg-pink"
                  transition={{ duration: reduceMotion ? 0 : 0.25 }}
                />
              )}
              <span className="relative">{option === "before" ? "Before" : "After"}</span>
            </button>
          ))}
        </div>

        {/* A made-up theatre with its own look, so nobody mistakes the prototype for the real site */}
        <div className="mt-4 overflow-hidden rounded-2xl bg-paper text-slate-800 shadow-2xl shadow-black/40 scheme-light [--focus:var(--color-stage)]">
          <div className="flex items-center justify-between gap-4 bg-stage px-5 py-3 text-white">
            <span className="font-semibold tracking-wide">Northgate Theatre</span>
            <span className="text-xs text-white/80">Fictional demo site</span>
          </div>

          <div className="min-h-[21rem] p-5 sm:min-h-[27rem] sm:p-7">
            {!done && (
              <div className="mb-5">
                <p className="text-sm text-slate-600">
                  Step {index + 1} of {steps.length}
                </p>
                <div className="mt-2 h-1.5 rounded-full bg-slate-300" aria-hidden="true">
                  <motion.div
                    className="h-full rounded-full bg-stage"
                    initial={false}
                    animate={{ width: `${((index + 1) / steps.length) * 100}%` }}
                    transition={{ duration: reduceMotion ? 0 : 0.35 }}
                  />
                </div>
              </div>
            )}

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${mode}-${done ? "done" : step.id}`}
                initial={reduceMotion ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, x: -24 }}
                transition={{ duration: 0.18 }}
              >
                <h3 ref={focusOnArrival} tabIndex={-1} className="mb-4 text-xl font-semibold text-slate-900 outline-none">
                  {done ? "Welcome, Friend!" : step.title}
                </h3>

                {done ? (
                  <DoneStep
                    mode={mode}
                    giftAid={!!giftAid}
                    onSwitch={() => start(mode === "before" ? "after" : "before", true)}
                  />
                ) : (
                  <form
                    noValidate
                    onSubmit={(event) => {
                      event.preventDefault();
                      next();
                    }}
                  >
                    {step.kind === "choose" && <ChooseStep mode={mode} />}
                    {step.kind === "basket" && <BasketStep />}
                    {step.kind === "giftaid" && <GiftAidStep choice={giftAid} onChange={setGiftAid} />}
                    {step.kind === "payment" && <PaymentStep payment={payment} />}
                    {step.fields && (
                      <DetailsStep
                        fields={step.fields}
                        uid={uid}
                        values={values}
                        errors={errors}
                        giftAid={!!giftAid}
                        onGiftAid={setGiftAid}
                        onChange={(id, value) => {
                          setValues((prev) => ({ ...prev, [id]: value }));
                          setErrors((prev) => ({ ...prev, [id]: "" }));
                        }}
                      />
                    )}

                    <div className="mt-6 flex items-center gap-5">
                      <button type="submit" aria-disabled={payment === "processing"} className={primaryButton}>
                        {step.kind === "payment" ? payLabel[payment] : (step.action ?? "Continue")}
                      </button>
                      {index > 0 && payment !== "processing" && (
                        <button type="button" onClick={() => goTo(index - 1)} className="py-2 underline underline-offset-4">
                          Back
                        </button>
                      )}
                    </div>
                    {step.kind === "giftaid" && (
                      <p className="mt-6 text-xs leading-relaxed text-slate-600">{giftAidSmallPrint}</p>
                    )}
                  </form>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          {step.fields && (
            <button
              type="button"
              onClick={fillExample}
              className="rounded-full border border-white/25 px-4 py-2 font-medium text-white transition-colors hover:border-pink hover:text-pink"
            >
              Fill in example details
            </button>
          )}
          <label className="flex cursor-pointer items-center gap-2 py-2">
            <input
              type="checkbox"
              checked={declineNext}
              onChange={(event) => setDeclineNext(event.target.checked)}
              className="size-4 accent-pink"
            />
            Decline the card on the first try
          </label>
        </div>
        <p className="mt-2 text-sm text-muted">No payment is taken, and nothing you type leaves this page.</p>
      </div>

      <aside className="space-y-4" aria-label="Research notes">
        <div className="glass p-5">
          <p className="text-sm text-lilac">{mode === "before" ? "What I saw" : "What changed"}</p>
          <p className="mt-2 text-white" aria-live="polite">
            {step.note}
          </p>
        </div>
        <Comparison mode={mode} giftAid={!!giftAid} instant={!!reduceMotion} />
      </aside>
    </div>
  );
}

function Comparison({ mode, giftAid, instant }: { mode: Mode; giftAid: boolean; instant: boolean }) {
  const rows = [
    { label: "Steps", value: flows[mode].length, max: flows.before.length },
    { label: "Required details", value: requiredCount(mode, giftAid), max: requiredCount("before", false) },
  ];
  return (
    <div className="glass p-5">
      <p className="text-sm text-lilac">In this prototype</p>
      <dl className="mt-4 space-y-5">
        {rows.map((row) => (
          <div key={row.label} className="flex flex-wrap justify-between text-sm">
            <dt>{row.label}</dt>
            <dd className="font-semibold text-white">{row.value}</dd>
            <dd className="mt-2 h-2 w-full rounded-full bg-white/10" aria-hidden="true">
              <motion.div
                className={`h-full rounded-full ${mode === "before" ? "bg-rose" : "bg-lilac"}`}
                initial={false}
                animate={{ width: `${(row.value / row.max) * 100}%` }}
                transition={{ duration: instant ? 0 : 0.5, ease: "easeOut" }}
              />
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 text-sm">
        {mode === "before"
          ? "In testing, becoming a Friend took participants 3 to 5 minutes."
          : "I haven't tested this version with people yet. That's the next step."}
      </p>
    </div>
  );
}
