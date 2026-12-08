import { redirect } from "next/navigation";
import { requireSession } from "@/lib/auth/session";

// /dashboard -> send each user to their own panel
export default async function DashboardIndex() {
  const session = await requireSession();
  redirect(`/dashboard/${session.role}`);
}













// import { Suspense } from "react";
// import { redirect } from "next/navigation";
// import { getSession } from "@/lib/auth/session";
// import Header from "@/components/Header";
// import Hero from "@/components/Hero";
// import Ticker from "@/components/Ticker";
// import MinistryPortals from "@/components/MinistryPortals";
// import TempleDirectory from "@/components/TempleDirectory";
// import Publications from "@/components/Publications";
// import Footer from "@/components/Footer";
// import LoginModal from "@/components/LoginModal";

// // Logged-in users go to their own dashboard.
// // "/?public=1" skips this, so they can still look at the public site.
// async function RedirectIfLoggedIn({ searchParams }) {
//   const { public: viewPublic } = await searchParams;
//   if (viewPublic !== "1") {
//     const session = await getSession();
//     if (session) redirect(`/dashboard/${session.role}`);
//   }
//   return null;
// }

// export default function HomePage({ searchParams }) {
//   return (
//     <>
//       <Suspense fallback={null}>
//         <RedirectIfLoggedIn searchParams={searchParams} />
//       </Suspense>
//       <Header />
//       <main>
//         <Hero />
//         <Ticker />
//         <MinistryPortals />
//         <TempleDirectory />
//         <Publications />
//       </main>
//       <Footer />
//       <LoginModal />
//     </>
//   );
// }
