import { requireRole } from "@/lib/auth/session";
import { getProfile } from "@/lib/executive/profile";
import ProfileForm from "@/components/executive/ProfileForm";

export const instant = false;

export const metadata = { title: "Executive Committee — ইসকন বাংলাদেশ" };

const bn = (n) => Number(n).toLocaleString("bn-BD");

function Avatar({ profile, size }) {
  const style = { width: size, height: size };
  if (profile.photoUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={profile.photoUrl} alt="" style={style} className="shrink-0 rounded-full object-cover" />
    );
  }
  return (
    <span
      style={style}
      className="flex shrink-0 items-center justify-center rounded-full bg-[#15803D] font-bold text-white"
    >
      {(profile.name || "?").trim()[0]}
    </span>
  );
}

export default async function ExecutiveDashboard() {
  const session = await requireRole("executive");
  const p = await getProfile(session);

  return (
    <div className="space-y-6">
      <section className="flex flex-wrap items-center gap-4 rounded-xl border border-[var(--line)] bg-white p-5">
        <Avatar profile={p} size={60} />
        <div className="min-w-0">
          <h1 className="font-display truncate text-xl font-bold">{p.name}</h1>
          <p className="truncate text-sm text-[var(--stone)]">
            @{p.username}
            {p.designation && ` · ${p.designation}`}
          </p>
        </div>
        <a
          href="#profile-form"
          className="ml-auto rounded-md border border-[#15803D] px-4 py-2 text-sm font-semibold text-[#15803D] hover:bg-[#15803D]/10"
        >
          প্রোফাইল সম্পাদনা
        </a>
      </section>

      <section className="overflow-hidden rounded-xl border border-[var(--line)] bg-white">
        {/* Banner uses your own picture: public/swamibhag_project.png */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/swamibhag_project.png" alt="" className="h-36 w-full object-cover" />
        <div className="p-5">
          <div className="flex items-center gap-4">
            <Avatar profile={p} size={60} />
            <div className="min-w-0">
              <h2 className="font-display truncate text-lg font-bold">{p.name}</h2>
              <p className="truncate text-sm text-[var(--stone)]">
                {[p.designation, p.mobile].filter(Boolean).join(" · ")}
              </p>
            </div>
          </div>

          {p.description && <p className="mt-4">{p.description}</p>}

          {(p.members !== null || p.budget !== null) && (
            <div className="mt-4 flex flex-wrap gap-2 text-sm font-medium">
              {p.members !== null && (
                <span className="rounded-full border border-[#15803D]/40 bg-[#15803D]/10 px-3 py-1">
                  সদস্য: {bn(p.members)} জন
                </span>
              )}
              {p.budget !== null && (
                <span className="rounded-full border border-[#15803D]/40 bg-[#15803D]/10 px-3 py-1">
                  বাজেট: {bn(p.budget)} লক্ষ
                </span>
              )}
            </div>
          )}
        </div>
      </section>

      <ProfileForm initial={p} />
    </div>
  );
}
