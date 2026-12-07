import { Briefcase, Building2, Crown, Flag, Flower2, KeyRound, Landmark, MapPin, ShieldCheck, Users } from "lucide-react";

// Icon and colour for each sign-up role card
export const ROLE_META = {
  temple: { Icon: Landmark, color: "#D97706" },
  ministry: { Icon: Building2, color: "#2563EB" },
  executive: { Icon: Users, color: "#16A34A" },
  ministry_rep: { Icon: Briefcase, color: "#7C3AED" },
  national_council: { Icon: Flag, color: "#DB2777" },
  division_secretary: { Icon: MapPin, color: "#0891B2" },
  temple_president: { Icon: Crown, color: "#A16207" },
  jps: { Icon: Flower2, color: "#EA580C" },
  child_protection: { Icon: ShieldCheck, color: "#DC2626" },
  central: { Icon: KeyRound, color: "#1B4A42" },
};
