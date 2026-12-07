// Shared by client and server code. Do not put secrets here.

export const SESSION_COOKIE = "__session";
export const SESSION_MAX_AGE_MS = 5 * 24 * 60 * 60 * 1000; // 5 days

// Order here = order shown on the sign-up screen
export const ROLE_LABELS = {
  temple: "টেম্পল অ্যাডমিন",
  ministry: "মিনিস্ট্রি অ্যাডমিন",
  executive: "Executive Committee",
  ministry_rep: "Ministry Rep",
  national_council: "Nat. Council",
  division_secretary: "Div. Secretary",
  temple_president: "Tem. President",
  jps: "JPS (Jayapataka Swami)",
  child_protection: "চাইল্ড প্রোটেকশন",
  central: "সেন্ট্রাল অ্যাডমিন",
};

// Every role that can log in
export const ROLE_VALUES = Object.keys(ROLE_LABELS);

// Roles a person may ask for when signing up.
// Asking is not getting: every request waits for approval (see scripts/set-role.mjs).
export const SIGNUP_ROLE_VALUES = ROLE_VALUES;
