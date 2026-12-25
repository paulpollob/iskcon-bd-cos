// What each role's profile contains. The form (browser) and the validation (server) both read this,
// so adding a field here adds it to the form and to the checks.
//
// Field types:
//   text, textarea, mobile (Bangladesh mobile), phone (any phone number), email, url,
//   date, select (needs options), photo, fixed (shown, cannot be changed)
import { DIVISIONS } from "@/lib/data";

export const allFields = (config) => config.sections.flatMap((s) => s.fields);

const PERSONAL = {
  title: "ব্যক্তিগত তথ্য (Personal Information)",
  fields: [
    { key: "fullName", label: "পূর্ণ নাম (Full Name — Academic Name)", type: "text", required: true },
    { key: "spiritualName", label: "আধ্যাত্মিক নাম (Spiritual Name — Initiation Name)", type: "text" },
    { key: "photo", label: "প্রোফাইল ছবি (Profile Photograph)", type: "photo" },
    { key: "dateOfBirth", label: "জন্মতারিখ (Date of Birth)", type: "date" },
    { key: "mobile", label: "মোবাইল নম্বর (Mobile Number)", type: "mobile", required: true },
    { key: "whatsapp", label: "হোয়াটসঅ্যাপ নম্বর (WhatsApp Number)", type: "mobile" },
    { key: "email", label: "ইমেইল (Email Address)", type: "email" },
    { key: "presentAddress", label: "বর্তমান ঠিকানা (Present Address)", type: "textarea" },
  ],
};

const ADDITIONAL = {
  title: "অতিরিক্ত তথ্য (Additional Information)",
  fields: [
    { key: "education", label: "শিক্ষাগত যোগ্যতা (Educational Qualification)", type: "text" },
    { key: "occupation", label: "পেশা (Professional Occupation)", type: "text" },
    { key: "expertise", label: "দক্ষতার ক্ষেত্র (Areas of Expertise)", type: "textarea" },
    { key: "emergencyContact", label: "জরুরি যোগাযোগ নম্বর (Emergency Contact Number)", type: "phone" },
  ],
};

const joinLine = (parts) => parts.filter(Boolean).join(" · ");

// The key of each profile is the role it belongs to
export const PROFILE_TYPES = {
  executive: {
    title: "Executive Committee Member Profile",
    accent: "#15803D",
    summary: (p) => joinLine([p.department, p.mobile]),
    sections: [
      PERSONAL,
      {
        title: "সাংগঠনিক তথ্য (Organizational Information)",
        fields: [
          { key: "designation", label: "কার্যনির্বাহী কমিটির পদবি (Executive Committee Designation)", type: "text", required: true },
          { key: "department", label: "বিভাগ / দায়িত্বক্ষেত্র (Department / Portfolio)", type: "text" },
          { key: "responsibilities", label: "অর্পিত দায়িত্বসমূহ (Assigned Responsibilities)", type: "textarea" },
          { key: "joiningDate", label: "কমিটিতে যোগদানের তারিখ (Committee Joining Date)", type: "date" },
          { key: "tenure", label: "মেয়াদ (Tenure / Term)", type: "text" },
          { key: "previousResponsibilities", label: "পূর্ববর্তী সাংগঠনিক দায়িত্ব (Previous Organizational Responsibilities)", type: "textarea" },
        ],
      },
      ADDITIONAL,
    ],
  },

  temple_president: {
    title: "Temple President Profile",
    accent: "#A16207",
    summary: (p) => joinLine([p.templeName, p.district, p.mobile]),
    sections: [
      PERSONAL,
      {
        title: "মন্দিরের তথ্য (Temple Information)",
        fields: [
          { key: "templeName", label: "মন্দির / কেন্দ্রের নাম (Temple / Center Name)", type: "text", required: true },
          { key: "templeAddress", label: "মন্দিরের ঠিকানা (Temple Address)", type: "textarea" },
          { key: "division", label: "বিভাগ (Division)", type: "select", options: DIVISIONS, required: true },
          { key: "district", label: "জেলা (District)", type: "text" },
          { key: "templePhone", label: "মন্দিরের যোগাযোগ নম্বর (Temple Contact Number)", type: "phone" },
          { key: "templeEmail", label: "মন্দিরের ইমেইল (Temple Email Address)", type: "email" },
          { key: "templeWebsite", label: "মন্দিরের ওয়েবসাইট (Temple Website, if available)", type: "url" },
        ],
      },
      {
        title: "সাংগঠনিক তথ্য (Organizational Information)",
        fields: [
          { key: "designation", label: "পদবি (Designation)", type: "fixed", value: "Temple President" },
          { key: "appointmentDate", label: "নিয়োগের তারিখ (Appointment Date)", type: "date" },
          { key: "tenure", label: "মেয়াদ (Tenure / Term)", type: "text" },
          { key: "reportingAuthority", label: "রিপোর্টিং কর্তৃপক্ষ (Reporting Authority)", type: "text" },
          { key: "previousResponsibilities", label: "পূর্ববর্তী মন্দির / সাংগঠনিক দায়িত্ব (Previous Temple / Organizational Responsibilities)", type: "textarea" },
        ],
      },
      ADDITIONAL,
    ],
  },
};
