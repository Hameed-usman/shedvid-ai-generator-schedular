import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Footer from "./components/Footer";

import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function Home() {
  const { userId } = await auth();

  if (userId) {
    redirect("/dashboard");
  }

  return (
    <main className="min-h-screen bg-[#030014] text-white overflow-hidden selection:bg-purple-500 selection:text-white">
      <Header />
      <Hero />
      <Features />

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 to-blue-900/20" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Dominate <br /> Social Media?
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8 text-lg">
            Join the creators who are saving 20+ hours a week with ShedVid.
            Start generating viral AI videos today.
          </p>
          <button className="px-10 py-4 rounded-full bg-white text-black font-bold text-lg hover:scale-105 transition-transform shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]">
            Get Started via AI
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
