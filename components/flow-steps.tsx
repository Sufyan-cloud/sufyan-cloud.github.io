import { Fragment, useState } from "react";
import { flows, isRequired, requiredCount, type Field, type Mode } from "@/lib/friend-flow";

// The screens of the fictional theatre site. FlowDemo owns the state and passes it down.

export type Payment = "idle" | "processing" | "declined" | "done";

export const primaryButton =
  "rounded-md bg-stage px-5 py-2.5 font-medium text-white transition-colors hover:bg-stage-hover";

export function ChooseStep({ mode }: { mode: Mode }) {
  return (
    <>
      {mode === "after" && (
        <p className="mb-4 rounded-md border-l-4 border-leaf bg-leaf-soft px-4 py-3">
          <strong>Northgate Theatre is a charity.</strong> Your membership helps pay for new productions and school
          visits.
        </p>
      )}
      <div className="flex items-center justify-between gap-4 rounded-lg border-2 border-stage bg-white p-4">
        <div>
          <p className="font-semibold">Friend</p>
          <p className="text-sm text-slate-600">
            {mode === "before"
              ? "Priority booking, newsletters and more"
              : "Support the theatre all year, with priority booking as a thank-you"}
          </p>
        </div>
        <p className="shrink-0 font-semibold">£120 a year</p>
      </div>
    </>
  );
}

const suggestions = [
  { item: "Book tickets", action: "Browse" },
  { item: "Buy a gift voucher", action: "Buy" },
  { item: "Subscribe to streaming", action: "Subscribe" },
  { item: "Make a donation", action: "Add" },
];

export function BasketStep() {
  const [detour, setDetour] = useState(false);
  return (
    <>
      <p className="flex justify-between rounded-lg bg-white px-4 py-3">
        Friend membership <span className="font-semibold">£120</span>
      </p>
      <p className="mt-5 text-sm font-medium text-slate-600">You might also like</p>
      <ul className="mt-2 divide-y divide-slate-200 rounded-lg bg-white text-sm">
        {suggestions.map(({ item, action }) => (
          <li key={item} className="flex items-center justify-between px-4 py-2">
            {item}
            <button
              type="button"
              aria-label={`${action}: ${item}`}
              onClick={() => setDetour(true)}
              className="rounded bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-700"
            >
              {action}
            </button>
          </li>
        ))}
      </ul>
      <p aria-live="polite" className="text-sm text-slate-600">
        {detour && (
          <span className="mt-3 block">That&apos;s a detour: on a real site, it would take you away from joining.</span>
        )}
      </p>
    </>
  );
}

type DetailsProps = {
  fields: Field[];
  uid: string;
  values: Record<string, string>;
  errors: Record<string, string>;
  giftAid: boolean;
  onChange: (id: string, value: string) => void;
  onGiftAid: (checked: boolean) => void;
};

export function DetailsStep({ fields, uid, values, errors, giftAid, onChange, onGiftAid }: DetailsProps) {
  return fields.map((field) => (
    <Fragment key={field.id}>
      {/* Gift Aid sits right above the field it changes */}
      {field.withGiftAid && <PlainGiftAid checked={giftAid} onChange={onGiftAid} />}
      <TextField
        field={field}
        id={`${uid}-${field.id}`}
        value={values[field.id] ?? ""}
        error={errors[field.id]}
        giftAid={giftAid}
        onChange={(value) => onChange(field.id, value)}
      />
    </Fragment>
  ));
}

type TextFieldProps = {
  field: Field;
  id: string;
  value: string;
  error?: string;
  giftAid: boolean;
  onChange: (value: string) => void;
};

function TextField({ field, id, value, error, giftAid, onChange }: TextFieldProps) {
  const required = isRequired(field, giftAid);
  const hint = giftAid && field.withGiftAid ? field.withGiftAid.hint : field.hint;
  const problem = required || value ? error : undefined; // an empty optional field is never wrong
  const describedBy = [hint && `${id}-hint`, problem && `${id}-error`].filter(Boolean).join(" ") || undefined;

  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-sm font-medium">
        {field.label}
        {!required && <span className="font-normal text-slate-600"> (optional)</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-slate-600">
          {hint}
        </p>
      )}
      <input
        id={id}
        // The password is masked with CSS, so browsers don't offer to save a made-up one
        type={field.type === "email" ? "email" : "text"}
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-required={required}
        aria-invalid={!!problem}
        aria-describedby={describedBy}
        className={`mt-1 w-full rounded-md border bg-white px-3 py-2 ${
          problem ? "border-red-700 ring-1 ring-red-700" : "border-slate-500"
        } ${field.type === "password" ? "[-webkit-text-security:disc]" : ""}`}
      />
      {problem && (
        <p id={`${id}-error`} className="mt-1 text-sm font-medium text-red-700">
          {problem}
        </p>
      )}
    </div>
  );
}

// After: what it is, who pays and what you're agreeing to, all next to the tick box.
// It covers everything GOV.UK says a Gift Aid declaration must include.
function PlainGiftAid({ checked, onChange }: { checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <fieldset className="mb-4 rounded-lg border border-slate-300 bg-white px-4 pb-4 pt-2 text-sm">
      <legend className="px-1 font-medium">
        Add Gift Aid <span className="font-normal text-slate-600">(optional)</span>
      </legend>
      <p>
        If you pay UK tax, the government will add £30 to your £120. It comes from tax you&apos;ve already paid, so it
        costs you nothing extra.
      </p>
      <label className="mt-3 flex cursor-pointer gap-3">
        <input
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          className="mt-0.5 size-4 shrink-0 accent-stage"
        />
        <span>
          Yes, claim Gift Aid on this payment. I pay UK Income Tax or Capital Gains Tax, and if it&apos;s less this tax
          year than the Gift Aid claimed on all my donations, I&apos;ll pay the difference.
        </span>
      </label>
    </fieldset>
  );
}

// Before: the benefit and a yes or no. FlowDemo adds the small print under the button, where the original had it.
export function GiftAidStep({ choice, onChange }: { choice?: boolean; onChange: (choice: boolean) => void }) {
  return (
    <>
      <p>Add Gift Aid and your £120 membership is worth £150 to us, at no extra cost to you.</p>
      <p className="mt-4 rounded-lg bg-slate-200/70 p-4 text-xl font-semibold">£120 + Gift Aid = £150</p>
      <fieldset className="mt-5">
        <legend className="font-medium">Are you able to Gift Aid?</legend>
        {[true, false].map((answer) => (
          <label key={String(answer)} className="mt-3 flex cursor-pointer items-center gap-3">
            <input
              type="radio"
              name="gift-aid"
              checked={choice === answer}
              onChange={() => onChange(answer)}
              className="size-4 accent-stage"
            />
            {answer ? "Yes, add Gift Aid" : "No, thank you"}
          </label>
        ))}
      </fieldset>
    </>
  );
}

const paymentMessage: Record<Payment, string> = {
  idle: "Card details would go here. This is a demo, so there's nothing to enter.",
  processing: "Contacting your bank. This usually takes a few seconds…",
  declined:
    "Your card was declined, and you haven't been charged. Your details are still here, so you can try again or use another card.",
  done: "",
};

export function PaymentStep({ payment }: { payment: Payment }) {
  const look = payment === "declined" ? "border-red-700 font-medium text-red-700" : "border-slate-400 text-slate-600";
  return (
    <p aria-live="polite" className={`rounded-lg border border-dashed bg-white p-4 ${look}`}>
      {paymentMessage[payment]}
    </p>
  );
}

export function DoneStep({ mode, giftAid, onSwitch }: { mode: Mode; giftAid: boolean; onSwitch: () => void }) {
  return (
    <>
      <p>
        That took {flows[mode].length} steps and {requiredCount(mode, giftAid)} required details.
        {mode === "after" && " Your receipt and Friend card would be in your inbox."}
      </p>
      <button type="button" onClick={onSwitch} className={`mt-6 ${primaryButton}`}>
        Now try the {mode === "before" ? "after" : "before"} version
      </button>
    </>
  );
}
