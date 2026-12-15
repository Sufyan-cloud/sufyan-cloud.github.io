// The two joining flows as plain data. FlowDemo renders whichever flow is selected, so changing a step,
// a field or a research note never means touching the UI code.

export type Mode = "before" | "after";

export type Field = {
  id: string;
  label: string;
  type?: "text" | "email" | "password";
  required?: boolean;
  hint?: string;
  example: string; // what "Fill in example details" types for you
  withGiftAid?: { hint: string; error: string }; // becomes required once Gift Aid is ticked, and says why
};

export type Step = {
  id: string;
  title: string;
  kind: "choose" | "basket" | "details" | "giftaid" | "payment";
  action?: string; // button text, "Continue" unless set
  fields?: Field[];
  note: string; // what I saw in testing, or what changed because of it
};

export const flows: Record<Mode, Step[]> = {
  before: [
    {
      id: "choose",
      title: "Choose a membership",
      kind: "choose",
      note: "A few participants took becoming a Friend for a subscription with perks, not a way to support a charity.",
    },
    {
      id: "basket",
      title: "Your basket",
      kind: "basket",
      note: "The basket suggests four more things to buy. None of them help you become a Friend, so it only takes longer.",
    },
    {
      id: "account",
      title: "Create an account",
      kind: "details",
      fields: [
        { id: "first", label: "First name", required: true, example: "Sam" },
        { id: "last", label: "Last name", required: true, example: "Taylor" },
        { id: "email", label: "Email address", type: "email", required: true, example: "sam@example.com" },
        { id: "password", label: "Password", type: "password", required: true, example: "not-a-real-password" },
      ],
      note: "One participant pointed out that donating hadn't needed an account or an address.",
    },
    {
      id: "address",
      title: "Your address",
      kind: "details",
      fields: [
        { id: "line1", label: "Address line 1", required: true, example: "1 Example Street" },
        { id: "city", label: "Town or city", required: true, example: "London" },
        { id: "postcode", label: "Postcode", required: true, example: "AB1 2CD" },
      ],
      note: "A few participants were reluctant to give their home address, because of their privacy.",
    },
    {
      id: "giftaid",
      title: "Add Gift Aid",
      kind: "giftaid",
      note: "The page explained the benefit, but participants still didn't know what Gift Aid was. What they were agreeing to was in small print under the button.",
    },
    {
      id: "payment",
      title: "Payment",
      kind: "payment",
      note: "Getting this far took participants 3 to 5 minutes, including thinking aloud.",
    },
  ],
  after: [
    {
      id: "choose",
      title: "Become a Friend",
      kind: "choose",
      action: "Continue as a guest",
      note: "The first thing it says is that the theatre is a charity. Only two of the four participants could tell that on the original site.",
    },
    {
      id: "details",
      title: "Your details",
      kind: "details",
      fields: [
        { id: "name", label: "Full name", required: true, example: "Sam Taylor" },
        {
          id: "email",
          label: "Email address",
          type: "email",
          required: true,
          hint: "For your receipt and Friend card.",
          example: "sam@example.com",
        },
        {
          id: "address",
          label: "Home address",
          hint: "Only if you'd like your card by post.",
          example: "1 Example Street, London, AB1 2CD",
          withGiftAid: {
            hint: "Charities have to record this to claim Gift Aid.",
            error: "Enter your home address, or untick Gift Aid",
          },
        },
      ],
      note: "No basket and no account. Your address is optional, unless you add Gift Aid: the charity can't claim it without one.",
    },
    {
      id: "payment",
      title: "Payment",
      kind: "payment",
      note: "Three steps instead of six, and two required details instead of seven (three with Gift Aid).",
    },
  ],
};

export const isRequired = (field: Field, giftAid: boolean) => !!field.required || (giftAid && !!field.withGiftAid);

// How many details someone has to give before they can pay
export const requiredCount = (mode: Mode, giftAid: boolean) =>
  flows[mode].flatMap((step) => step.fields ?? []).filter((field) => isRequired(field, giftAid)).length;

// Modelled on HMRC's template declaration: correct, but hard going.
export const giftAidSmallPrint =
  "By choosing “Yes” and continuing, you agree to the following: I want to Gift Aid my donation of £120 and any donations I make in the future or have made in the past 4 years to Northgate Theatre. I am a UK taxpayer and understand that if I pay less Income Tax and/or Capital Gains Tax in the current tax year than the amount of Gift Aid claimed on all my donations it is my responsibility to pay any difference.";
