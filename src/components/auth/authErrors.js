// Messages shown on the login and sign-up pages
export const FIELD_ERRORS = {
  fullName: "পুরো নাম লিখুন (কমপক্ষে ২ অক্ষর)।",
  mobile: "মোবাইল নম্বর সঠিক নয় (যেমন: 01XXXXXXXXX)।",
  email: "ইমেইল সঠিক নয়।",
  username: "ইউজারনেমে ইংরেজি অক্ষর, সংখ্যা, _ বা . ব্যবহার করুন (৩–৩০ অক্ষর)।",
  password: "পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।",
  role: "একটি ভূমিকা নির্বাচন করুন।",
};

export function errorText(code, field) {
  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
    case "auth/invalid-email":
      return "ইমেইল বা পাসওয়ার্ড সঠিক নয়।";
    case "auth/user-disabled":
      return "এই অ্যাকাউন্টটি বন্ধ করা হয়েছে।";
    case "auth/too-many-requests":
      return "অনেকবার ভুল চেষ্টা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।";
    case "auth/network-request-failed":
      return "ইন্টারনেট সংযোগ পরীক্ষা করুন।";
    case "pending-approval":
      return "আপনার অ্যাকাউন্ট এখনো সেন্ট্রাল অ্যাডমিনের অনুমোদনের অপেক্ষায় আছে।";
    case "rejected":
      return "আপনার আবেদনটি অনুমোদিত হয়নি। কেন্দ্রীয় অ্যাডমিনের সাথে যোগাযোগ করুন।";
    case "no-role":
      return "এই অ্যাকাউন্টে কোনো রোল নির্ধারিত নেই। কেন্দ্রীয় অ্যাডমিনের সাথে যোগাযোগ করুন।";
    case "email-taken":
      return "এই ইমেইল দিয়ে আগেই অ্যাকাউন্ট খোলা হয়েছে।";
    case "username-taken":
      return "এই ইউজারনেমটি আগেই ব্যবহৃত হয়েছে। অন্য একটি বেছে নিন।";
    case "invalid-input":
      return FIELD_ERRORS[field] ?? "তথ্যগুলো আবার যাচাই করুন।";
    default:
      return "কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।";
  }
}
