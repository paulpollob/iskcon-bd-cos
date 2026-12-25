// Shown for tabs that are not built yet
export default function ComingSoon({ title }) {
  return (
    <section className="rounded-xl border border-(--line) bg-white p-6">
      <h1 className="font-display text-xl font-bold sm:text-2xl">{title}</h1>
      <p className="mt-2 text-(--stone)">এই অংশটি শীঘ্রই যুক্ত করা হবে।</p>
    </section>
  );
}
