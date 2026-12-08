// Shared by the messaging page (browser) and the server code. No secrets here.

// Group notices. A message sent to a group is meant for everyone with one of these roles.
export const GROUPS = [
  { id: "group-temples", title: "সকল মন্দির", roles: ["temple", "temple_president"] },
  { id: "group-ministries", title: "সকল মিনিস্ট্রি", roles: ["ministry", "ministry_rep"] },
  { id: "group-governing", title: "সকল পরিচালনা পর্ষদ", roles: ["executive", "national_council", "division_secretary"] },
];

// Filter chips above the conversation list
export const CHIP_ROLES = [
  "executive",
  "ministry_rep",
  "national_council",
  "division_secretary",
  "temple_president",
  "jps",
  "child_protection",
];

export const MAX_MESSAGE_LENGTH = 2000;

export const dmThreadId = (uid) => `dm-${uid}`;
