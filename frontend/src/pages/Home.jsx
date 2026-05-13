import { Link } from "react-router-dom";

import {
  Shield,
  Building2,
  Users,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

function Home() {

  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200">

      {/* NAVBAR */}
      <nav className="px-8 py-5 flex items-center justify-between max-w-7xl mx-auto">

        <div className="flex items-center gap-3">

          <div className="h-10 w-10 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg">

            <Shield className="h-5 w-5 text-white" />

          </div>

          <span className="font-bold text-2xl bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            CivicAI
          </span>

        </div>

        <div className="flex items-center gap-3">

          <Link
            to="/"
            className="px-4 py-2 text-sm font-medium hover:text-blue-600 transition"
          >
            Sign in
          </Link>

          <Link
            to="/register"
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold shadow-lg hover:scale-105 transition"
          >
            Get Started
          </Link>

        </div>

      </nav>

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-8 pt-20 pb-32 text-center">

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-xl border border-white/40 text-sm font-medium mb-8 shadow-lg">

          <Sparkles className="h-4 w-4 text-blue-600" />

          AI-Powered Urban Compliance Platform

        </div>

        <h1 className="text-5xl md:text-7xl font-black tracking-tight max-w-5xl mx-auto leading-[1.05] text-slate-800">

          Smarter Cities.
          <br />

          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Transparent Governance.
          </span>

        </h1>

        <p className="mt-8 text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed">

          A unified platform connecting citizens,
          builders, and government authorities to
          streamline urban compliance, complaints,
          and construction approvals — powered by AI.

        </p>

        {/* BUTTONS */}
        <div className="mt-10 flex items-center justify-center gap-4 flex-wrap">

          <Link
            to="/register"
            className="px-7 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-xl hover:scale-105 transition-all flex items-center gap-2"
          >

            Launch Dashboard

            <ArrowRight className="h-4 w-4" />

          </Link>

          <Link
            to="/"
            className="px-7 py-4 rounded-2xl bg-white/70 backdrop-blur-xl border border-white/40 font-semibold hover:bg-white transition-all shadow-lg"
          >
            Sign in
          </Link>

        </div>

      </section>

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-8 pb-24 grid md:grid-cols-3 gap-6">

        {[
          {
            icon: Users,
            title: "For Citizens",
            desc:
              "Report violations, track complaints, and engage with your city in real-time.",
            color:
              "from-blue-500 to-cyan-500",
          },

          {
            icon: Building2,
            title: "For Builders",
            desc:
              "Submit construction plans for instant AI compliance review and approval.",
            color:
              "from-indigo-500 to-purple-500",
          },

          {
            icon: Shield,
            title: "For Government",
            desc:
              "Centralized command center to review, approve, and govern with confidence.",
            color:
              "from-violet-500 to-fuchsia-500",
          },

        ].map((feature, index) => (

          <div
            key={index}
            className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 hover:-translate-y-1 transition-all duration-300 shadow-xl border border-white/40"
          >

            <div
              className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg mb-6`}
            >

              <feature.icon className="h-7 w-7 text-white" />

            </div>

            <h3 className="font-bold text-2xl text-slate-800">
              {feature.title}
            </h3>

            <p className="text-slate-500 mt-3 leading-relaxed">
              {feature.desc}
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm text-slate-500">

              <CheckCircle2 className="h-4 w-4 text-green-500" />

              Instant Access

            </div>

          </div>

        ))}

      </section>

    </div>

  );

}

export default Home;