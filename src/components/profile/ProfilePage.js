import { getProfile } from "@/lib/profile/profile";
import { PROFILE_TYPES } from "@/lib/profile/fields";
import ProfileForm from "./ProfileForm";

function Avatar({ photo, name, accent, size }) {
  const style = { width: size, height: size };
  if (photo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={photo} alt="" style={style} className="shrink-0 rounded-full object-cover" />
    );
  }
  return (
    <span
      style={{ ...style, background: accent }}
      className="flex shrink-0 items-center justify-center rounded-full text-xl font-bold text-white"
    >
      {(name || "?").trim()[0]}
    </span>
  );
}

// Profile of the logged-in person. The kind of profile follows the role.
export default async function ProfilePage({ session }) {
  const type = session.role;
  const config = PROFILE_TYPES[type];
  const p = await getProfile(session, type);

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-xl border border-[var(--line)] bg-white">
        {/* Banner uses your own picture: public/swamibhag_project.png */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/swamibhag_project.png" alt="" className="h-32 w-full object-cover" />
        <div className="flex flex-wrap items-center gap-4 p-5">
          <Avatar photo={p.photo} name={p.fullName} accent={config.accent} size={72} />
          <div className="min-w-0">
            <h1 className="font-display truncate text-xl font-bold">
              {p.fullName}
              {p.spiritualName && <span className="font-normal text-[var(--stone)]"> ({p.spiritualName})</span>}
            </h1>
            <p className="truncate text-sm text-[var(--stone)]">
              @{p.username}
              {p.designation && ` · ${p.designation}`}
            </p>
            <p className="truncate text-sm text-[var(--stone)]">{config.summary(p)}</p>
          </div>
          <a
            href="#profile-form"
            style={{ borderColor: config.accent, color: config.accent }}
            className="ml-auto rounded-md border px-4 py-2 text-sm font-semibold hover:bg-black/5"
          >
            প্রোফাইল সম্পাদনা
          </a>
        </div>
      </section>

      <ProfileForm type={type} initial={p} />
    </div>
  );
}
