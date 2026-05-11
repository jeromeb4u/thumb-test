"use client";

import {
  Play,
  Users,
  BarChart3,
  Zap,
  Target,
  Columns3,
  Upload,
  Settings,
  FlaskConical,
  Award,
  Check,
  Star,
  Twitter,
  Youtube,
  MessageCircle,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [countersVisible, setCountersVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setCountersVisible(true); },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const features = [
    {
      icon: <Users className="w-6 h-6" />,
      title: "Real Viewer Panel",
      desc: "Opted-in viewers matched to your niche see your thumbnails in a natural feed environment.",
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Demographic Breakdown",
      desc: "Get age, gender, and location data for every test — know exactly who clicked and why.",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "24-Hour Results",
      desc: "No waiting weeks. Real data in 24 hours so you can publish with confidence.",
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Platform-Specific Testing",
      desc: "Test on YouTube, TikTok, or both. Results are tailored to each platform's audience.",
    },
    {
      icon: <FlaskConical className="w-6 h-6" />,
      title: "Click-Through Measurement",
      desc: "Precise CTR, not vanity metrics. Know the actual click rate for each thumbnail.",
    },
    {
      icon: <Columns3 className="w-6 h-6" />,
      title: "Side-by-Side Comparison",
      desc: "Both thumbnails shown simultaneously to the same audience pool for fair, accurate results.",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      channel: "Cooking · 340K subscribers",
      avatar: "SC",
      color: "bg-amber-500",
      quote:
        "My CTR went up 31% after switching to the winner thumbnail. ThumbTest paid for itself in one video.",
      stars: 5,
    },
    {
      name: "Marcus Webb",
      channel: "Tech Reviews · 89K subscribers",
      avatar: "MW",
      color: "bg-blue-500",
      quote:
        "Finally, data-driven thumbnails instead of guessing. My audience responds way better to the tested thumbnails.",
      stars: 5,
    },
    {
      name: "Priya Nair",
      channel: "Fitness · 1.2M subscribers",
      avatar: "PN",
      color: "bg-emerald-500",
      quote:
        "I run every thumbnail through ThumbTest now. Worth every cent of the Growth plan.",
      stars: 5,
    },
  ];

  const plans = [
    {
      name: "Starter",
      price: "$0",
      period: "/mo",
      desc: "Perfect for trying out ThumbTest.",
      features: ["1 test per month", "50 viewers per test", "Basic reports", "Email support"],
      cta: "Start Free",
      highlighted: false,
    },
    {
      name: "Growth",
      price: "$19",
      period: "/mo",
      desc: "For creators serious about growth.",
      features: ["5 tests per month", "100 viewers per test", "Demographic breakdown", "Priority email support"],
      cta: "Start Growth",
      highlighted: true,
    },
    {
      name: "Pro",
      price: "$49",
      period: "/mo",
      desc: "For power users and agencies.",
      features: ["Unlimited tests", "500 viewers per test", "Demographic breakdown", "API access", "Dedicated support"],
      cta: "Start Pro",
      highlighted: false,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0f172a]">
      {/* NavBar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${scrolled ? "bg-white/95 shadow-sm backdrop-blur-sm border-b border-[#e2e8f0]" : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo("hero")}>
              <div className="w-8 h-8 bg-[#1d4ed8] rounded-lg flex items-center justify-center">
                <Play className="w-4 h-4 text-white fill-white" />
              </div>
              <span className="font-bold text-lg text-[#0f172a]">ThumbTest</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollTo("how-it-works")} className="text-sm text-[#64748b] hover:text-[#0f172a] transition-colors">How It Works</button>
              <button onClick={() => scrollTo("pricing")} className="text-sm text-[#64748b] hover:text-[#0f172a] transition-colors">Pricing</button>
              <button className="text-sm text-[#64748b] hover:text-[#0f172a] transition-colors">Login</button>
              <button onClick={() => scrollTo("cta")} className="bg-[#1d4ed8] text-white text-sm px-4 py-2 rounded-lg hover:bg-[#1e40af] transition-colors font-medium">
                Start Testing
              </button>
            </div>

            <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-[#e2e8f0] px-4 py-4 flex flex-col gap-4">
            <button onClick={() => scrollTo("how-it-works")} className="text-left text-[#64748b] hover:text-[#0f172a]">How It Works</button>
            <button onClick={() => scrollTo("pricing")} className="text-left text-[#64748b] hover:text-[#0f172a]">Pricing</button>
            <button className="text-left text-[#64748b] hover:text-[#0f172a]">Login</button>
            <button onClick={() => scrollTo("cta")} className="bg-[#1d4ed8] text-white text-sm px-4 py-2 rounded-lg font-medium w-fit">Start Testing</button>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section id="hero" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-[#1d4ed8]/10 text-[#1d4ed8] text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            <Zap className="w-4 h-4" />
            24-hour results. 100 real viewers.
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Test your thumbnails.
            <br />
            <span className="text-[#1d4ed8]">Before you publish.</span>
          </h1>
          <p className="text-lg sm:text-xl text-[#64748b] max-w-2xl mx-auto mb-10">
            ThumbTest puts your thumbnails in front of 100 real, opted-in viewers and tells you which one wins — with demographic breakdown in 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => scrollTo("cta")} className="bg-[#1d4ed8] text-white px-8 py-3.5 rounded-xl text-lg font-semibold hover:bg-[#1e40af] transition-all hover:scale-[1.02] shadow-lg shadow-[#1d4ed8]/20">
              Start Testing Free
            </button>
            <button onClick={() => scrollTo("how-it-works")} className="border border-[#e2e8f0] text-[#0f172a] px-8 py-3.5 rounded-xl text-lg font-medium hover:bg-[#f1f5f9] transition-colors flex items-center justify-center gap-2">
              See How It Works
              <ChevronDown className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Test Preview */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-3xl border border-[#e2e8f0] p-6 sm:p-10 shadow-sm">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold mb-2">How a test works</h2>
              <p className="text-[#64748b]">From upload to winner in 3 steps</p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6">
              {/* Step 1 */}
              <div className="border border-[#e2e8f0] rounded-2xl p-5 relative">
                <div className="absolute -top-3 left-5 bg-[#1d4ed8] text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">1</div>
                <div className="mb-3">
                  <Upload className="w-5 h-5 text-[#64748b]" />
                </div>
                <h3 className="font-semibold text-sm mb-2">Upload Thumbnails</h3>
                <p className="text-xs text-[#64748b] mb-3">Drop two thumbnail options — A and B — for the same video.</p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="aspect-video bg-[#f1f5f9] rounded-lg flex items-center justify-center border-2 border-dashed border-[#e2e8f0]">
                    <span className="text-xs text-[#64748b] font-medium">A</span>
                  </div>
                  <div className="aspect-video bg-[#f1f5f9] rounded-lg flex items-center justify-center border-2 border-dashed border-[#e2e8f0]">
                    <span className="text-xs text-[#64748b] font-medium">B</span>
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="border border-[#e2e8f0] rounded-2xl p-5 relative">
                <div className="absolute -top-3 left-5 bg-[#1d4ed8] text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">2</div>
                <div className="mb-3">
                  <Columns3 className="w-5 h-5 text-[#64748b]" />
                </div>
                <h3 className="font-semibold text-sm mb-2">A/B Split Screen</h3>
                <p className="text-xs text-[#64748b] mb-3">Both thumbnails shown to 100 matched viewers — split 50/50.</p>
                <div className="flex items-center gap-1">
                  <div className="flex-1 h-12 bg-[#f1f5f9] rounded-lg flex items-center justify-center border border-[#e2e8f0]">
                    <span className="text-xs font-medium text-[#64748b]">A</span>
                  </div>
                  <div className="h-8 w-px bg-[#e2e8f0]" />
                  <div className="flex-1 h-12 bg-[#f1f5f9] rounded-lg flex items-center justify-center border border-[#e2e8f0]">
                    <span className="text-xs font-medium text-[#64748b]">B</span>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="border border-[#059669]/30 rounded-2xl p-5 relative bg-gradient-to-b from-[#059669]/5 to-transparent">
                <div className="absolute -top-3 left-5 bg-[#059669] text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                  <Award className="w-3.5 h-3.5" />
                </div>
                <div className="mb-3">
                  <BarChart3 className="w-5 h-5 text-[#059669]" />
                </div>
                <h3 className="font-semibold text-sm mb-2">Winner + Breakdown</h3>
                <p className="text-xs text-[#64748b] mb-3">Get the winner thumbnail with full demographic data.</p>
                <div className="bg-white rounded-xl p-3 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#059669] flex items-center gap-1">
                      <Check className="w-3 h-3" /> Thumbnail B wins
                    </span>
                    <span className="text-xs text-[#64748b]">CTR 4.2% vs 2.8%</span>
                  </div>
                  {[
                    { label: "18-24", val: 38 },
                    { label: "25-34", val: 41 },
                    { label: "35+", val: 21 },
                  ].map(({ label, val }) => (
                    <div key={label} className="flex items-center gap-2">
                      <span className="text-xs text-[#64748b] w-8">{label}</span>
                      <div className="flex-1 bg-[#f1f5f9] h-1.5 rounded-full overflow-hidden">
                        <div className="bg-[#059669] h-full rounded-full" style={{ width: `${val}%` }} />
                      </div>
                      <span className="text-xs text-[#64748b] w-6 text-right">{val}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">Everything you need to test smarter</h2>
            <p className="text-[#64748b] text-lg">Real data, fast turnaround, actionable insights.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon, title, desc }) => (
              <div key={title} className="bg-white border border-[#e2e8f0] rounded-2xl p-6 hover:shadow-md hover:-translate-y-0.5 transition-all duration-150">
                <div className="w-10 h-10 bg-[#1d4ed8]/10 text-[#1d4ed8] rounded-xl flex items-center justify-center mb-4">
                  {icon}
                </div>
                <h3 className="font-semibold text-base mb-2">{title}</h3>
                <p className="text-sm text-[#64748b] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">How It Works</h2>
            <p className="text-[#64748b] text-lg">Up and running in under 5 minutes.</p>
          </div>
          <div className="grid sm:grid-cols-4 gap-6 relative">
            {[
              { icon: <Upload className="w-6 h-6" />, step: "01", title: "Upload Thumbnails", desc: "Drag and drop two thumbnail options for your video." },
              { icon: <Settings className="w-6 h-6" />, step: "02", title: "Set Audience", desc: "Choose your target demographics, niche, and platform." },
              { icon: <Users className="w-6 h-6" />, step: "03", title: "A/B Test Runs", desc: "100 real, opted-in viewers are shown your thumbnails 50/50." },
              { icon: <Award className="w-6 h-6" />, step: "04", title: "Get Winner", desc: "Receive your winner report with full demographic breakdown." },
            ].map(({ icon, step, title, desc }, i) => (
              <div key={step} className="relative flex flex-col items-center text-center">
                {i < 3 && (
                  <div className="hidden sm:block absolute top-8 left-[60%] right-0 h-px bg-[#e2e8f0] z-0" />
                )}
                <div className="w-16 h-16 bg-[#1d4ed8] text-white rounded-2xl flex items-center justify-center mb-4 relative z-10 shadow-lg shadow-[#1d4ed8]/20">
                  {icon}
                </div>
                <span className="text-xs font-bold text-[#1d4ed8] mb-1">{step}</span>
                <h3 className="font-semibold text-base mb-1.5">{title}</h3>
                <p className="text-sm text-[#64748b]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section ref={statsRef} className="py-14 px-4 sm:px-6 lg:px-8 bg-[#1d4ed8]">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-3 gap-8 text-center text-white">
          {[
            { value: "12,400+", label: "Tests Run" },
            { value: "8,200+", label: "Creators" },
            { value: "23%", label: "Avg CTR Lift" },
          ].map(({ value, label }) => (
            <div key={label}>
              <div className="text-3xl sm:text-4xl font-bold mb-1">{value}</div>
              <div className="text-sm text-white/70">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">Creators love the data</h2>
            <p className="text-[#64748b] text-lg">Real results from real YouTubers.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map(({ name, channel, avatar, color, quote, stars }) => (
              <div key={name} className="bg-white border border-[#e2e8f0] rounded-2xl p-6 flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 ${color} rounded-full flex items-center justify-center text-white font-bold text-sm`}>
                    {avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{name}</div>
                    <div className="text-xs text-[#64748b]">{channel}</div>
                  </div>
                </div>
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: stars }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-[#64748b] leading-relaxed flex-1">&ldquo;{quote}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">Simple, transparent pricing</h2>
            <p className="text-[#64748b] text-lg">Start free. Upgrade when you need more.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map(({ name, price, period, desc, features: feat, cta, highlighted }) => (
              <div key={name} className={`rounded-2xl p-6 flex flex-col ${highlighted ? "bg-[#1d4ed8] text-white ring-4 ring-[#1d4ed8]/20" : "bg-white border border-[#e2e8f0]"}`}>
                <div className="mb-1">
                  <span className={`text-sm font-semibold ${highlighted ? "text-white/80" : "text-[#64748b]"}`}>{name}</span>
                </div>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-3xl font-bold">{price}</span>
                  <span className={`text-sm ${highlighted ? "text-white/70" : "text-[#64748b]"}`}>{period}</span>
                </div>
                <p className={`text-sm mb-6 ${highlighted ? "text-white/80" : "text-[#64748b]"}`}>{desc}</p>
                <ul className="space-y-2 mb-8 flex-1">
                  {feat.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${highlighted ? "text-white" : "text-[#059669]"}`} />
                      <span className={highlighted ? "text-white/90" : "text-[#0f172a]"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all ${highlighted ? "bg-white text-[#1d4ed8] hover:bg-white/90" : "bg-[#1d4ed8] text-white hover:bg-[#1e40af]"}`}>
                  {cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#1d4ed8] to-[#1e3a8a]">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to stop guessing?</h2>
          <p className="text-lg text-white/80 mb-8">Start testing your thumbnails today. No credit card required.</p>
          <button className="bg-white text-[#1d4ed8] px-10 py-4 rounded-xl text-lg font-semibold hover:bg-white/90 transition-all hover:scale-[1.02] shadow-xl">
            Get Started — It&#39;s Free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-[#0f172a] text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-4 gap-8 mb-10">
            <div className="sm:col-span-1">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 bg-[#1d4ed8] rounded-lg flex items-center justify-center">
                  <Play className="w-3.5 h-3.5 text-white fill-white" />
                </div>
                <span className="font-bold text-base">ThumbTest</span>
              </div>
              <p className="text-sm text-white/50">A/B test your thumbnails with real viewers.</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-3">Product</h4>
              <ul className="space-y-2">
                {["Features", "Pricing", "How It Works", "API"].map((l) => (
                  <li key={l}><button className="text-sm text-white/50 hover:text-white transition-colors">{l}</button></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-3">Company</h4>
              <ul className="space-y-2">
                {["Blog", "About", "Privacy", "Terms"].map((l) => (
                  <li key={l}><button className="text-sm text-white/50 hover:text-white transition-colors">{l}</button></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-3">Connect</h4>
              <div className="flex gap-3">
                <button className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                  <Twitter className="w-4 h-4" />
                </button>
                <button className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                  <Youtube className="w-4 h-4" />
                </button>
                <button className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                  <MessageCircle className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-6 text-center">
            <p className="text-sm text-white/40">© 2026 ThumbTest. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
