// Checks what the person typed against lib/profile/fields.js. Server only.
import "server-only";
import { PROFILE_TYPES, allFields } from "./fields";

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
// Accept Bangla digits, spaces and dashes in phone numbers
const cleanPhone = (v) => v.replace(/[০-৯]/g, (d) => BN_DIGITS.indexOf(d)).replace(/[\s-]/g, "");

function isRealDate(v) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const d = new Date(`${v}T00:00:00Z`);
  const year = d.getUTCFullYear();
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v && year >= 1900 && year <= 2100;
}

// Returns { data } (clean values for every field) or { error: "<key of the first wrong field>" }
export function validateProfile(type, input) {
  const config = PROFILE_TYPES[type];
  const data = {};

  for (const f of allFields(config)) {
    if (f.type === "fixed") {
      data[f.key] = f.value; // cannot be changed by the person
      continue;
    }

    let v = typeof input?.[f.key] === "string" ? input[f.key].trim() : "";
    if (!v) {
      if (f.required) return { error: f.key };
      data[f.key] = "";
      continue;
    }

    switch (f.type) {
      case "text":
        if (v.length > 200) return { error: f.key };
        break;
      case "textarea":
        if (v.length > 1000) return { error: f.key };
        break;
      case "mobile":
        v = cleanPhone(v);
        if (!/^(?:\+?88)?01[3-9]\d{8}$/.test(v)) return { error: f.key };
        v = v.replace(/^\+?88/, ""); // store as 01XXXXXXXXX
        break;
      case "phone":
        v = cleanPhone(v);
        if (!/^\+?\d{6,15}$/.test(v)) return { error: f.key };
        break;
      case "email":
        v = v.toLowerCase();
        if (v.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return { error: f.key };
        break;
      case "url":
        if (v.length > 200 || !/^https?:\/\/\S+$/i.test(v)) return { error: f.key };
        break;
      case "date":
        if (!isRealDate(v)) return { error: f.key };
        break;
      case "select":
        if (!f.options.includes(v)) return { error: f.key };
        break;
      case "photo":
        // a small JPEG made in the browser (see ProfileForm)
        if (v.length > 200000 || !/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(v)) return { error: f.key };
        break;
      default:
        return { error: f.key };
    }
    data[f.key] = v;
  }

  return { data };
}
