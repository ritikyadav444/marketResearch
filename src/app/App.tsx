import { useState } from "react";
import {
  BarChart3,
  Users,
  Globe,
  Award,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Star,
  TrendingUp,
  Search,
  FileText,
  Database,
  Lightbulb,
  Shield,
  Clock,
  Target,
  HeartPulse,
  Building2,
  ShoppingBag,
  Car,
  Store,
  Wifi,
  Landmark,
  GraduationCap,
  Twitter,
  Linkedin,
  Facebook,
  Menu,
  X,
  CheckCircle2,
} from "lucide-react";

// ─── Reusable primitives ────────────────────────────────────────────────────

function Btn({
  variant = "primary",
  children,
  className = "",
  onClick,
  type,
}: {
  variant?: "primary" | "secondary" | "ghost";
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}) {
  const base =
    "inline-flex items-center gap-2 font-semibold rounded-xl px-6 py-3 transition-all duration-200 cursor-pointer text-sm leading-none";
  const variants = {
    primary:
      "bg-[#2563EB] text-white hover:bg-[#1E40AF] shadow-[0_4px_14px_rgba(37,99,235,0.35)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.45)] active:scale-[0.98]",
    secondary:
      "bg-white text-[#2563EB] border border-[#2563EB] hover:bg-[#EFF6FF] active:scale-[0.98]",
    ghost:
      "text-[#2563EB] hover:bg-[#EFF6FF] active:scale-[0.98] px-4",
  };
  return (
    <button
      type={type}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

function SectionTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[#2563EB] font-semibold text-xs tracking-widest uppercase bg-[#EFF6FF] px-3 py-1.5 rounded-full mb-4">
      <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] inline-block" />
      {children}
    </span>
  );
}

// ─── 1. Navigation ─────────────────────────────────────────────────────────

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = ["About", "Services", "Industries", "Careers", "Blog", "Contact"];
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-[rgba(37,99,235,0.1)] shadow-sm">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16 h-18 flex items-center justify-between gap-8">
        {/* Logo */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-[#2563EB] flex items-center justify-center">
            <BarChart3 className="w-4.5 h-4.5 text-white" size={18} />
          </div>
          <span className="font-bold text-[#111827] text-lg tracking-tight">
            Insightify
          </span>
        </div>

        {/* Desktop links */}
        <nav className="hidden lg:flex items-center gap-6">
          {links.map((l) => (
            <a
              key={l}
              href="#"
              className="text-[#374151] font-medium text-sm hover:text-[#2563EB] transition-colors"
            >
              {l}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Btn variant="primary" className="text-sm px-5 py-2.5">
            Get a Quote
          </Btn>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-2 rounded-lg hover:bg-[#EFF6FF] text-[#374151]"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-[rgba(37,99,235,0.1)] px-8 py-4 flex flex-col gap-3">
          {links.map((l) => (
            <a key={l} href="#" className="text-[#374151] font-medium text-sm py-1">
              {l}
            </a>
          ))}
          <Btn variant="primary" className="mt-2 self-start">
            Get a Quote
          </Btn>
        </div>
      )}
    </header>
  );
}

// ─── 2. Hero ────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#EFF6FF] to-[#DBEAFE] pt-20 pb-24">
      {/* Subtle decorative blobs */}
      <div className="pointer-events-none absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-[#2563EB]/5 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#06B6D4]/8 blur-3xl" />

      <div className="max-w-[1440px] mx-auto px-8 lg:px-16 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left content */}
        <div className="space-y-6">
          <SectionTag>Trusted by 500+ Enterprises Worldwide</SectionTag>
          <h1 className="text-5xl xl:text-[56px] font-bold text-[#111827] leading-[1.1] tracking-tight">
            Data-Driven{" "}
            <span className="text-[#2563EB]">Market Intelligence</span>{" "}
            for Confident Decisions
          </h1>
          <p className="text-lg text-[#6B7280] leading-relaxed max-w-xl">
            We transform complex market data into clear strategic insights. From
            consumer behavior to competitive landscape analysis, Insightify
            equips enterprise leaders with the intelligence they need to grow.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Btn variant="primary">
              Explore Our Services <ArrowRight size={16} />
            </Btn>
            <Btn variant="secondary">View Case Studies</Btn>
          </div>
          <div className="flex items-center gap-6 pt-4">
            <div className="flex -space-x-2">
              {["2220/3267219", "2182/3867892", "2220/2340645"].map((id, i) => (
                <img
                  key={i}
                  src={`https://images.unsplash.com/photo-${id}?w=40&h=40&fit=crop&auto=format`}
                  alt="Client"
                  className="w-9 h-9 rounded-full border-2 border-white object-cover bg-[#DBEAFE]"
                />
              ))}
            </div>
            <p className="text-sm text-[#6B7280]">
              <span className="font-semibold text-[#111827]">500+</span> enterprise
              clients trust us
            </p>
          </div>
        </div>

        {/* Right illustration / image */}
        <div className="relative hidden lg:block">
          <div className="relative rounded-2xl overflow-hidden shadow-[0_32px_64px_rgba(37,99,235,0.18)]">
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=720&h=540&fit=crop&auto=format"
              alt="Business analytics dashboard"
              className="w-full h-[480px] object-cover bg-[#DBEAFE]"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#2563EB]/20 to-transparent" />
          </div>
          {/* Floating stat card */}
          <div className="absolute -bottom-6 -left-8 bg-white rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] flex items-center justify-center">
              <TrendingUp size={20} className="text-[#2563EB]" />
            </div>
            <div>
              <p className="text-xs text-[#6B7280] font-medium">Report Accuracy</p>
              <p className="text-lg font-bold text-[#111827]">98.7%</p>
            </div>
          </div>
          {/* Floating badge */}
          <div className="absolute -top-4 -right-4 bg-[#2563EB] rounded-2xl shadow-lg p-3 flex items-center gap-2">
            <CheckCircle2 size={16} className="text-white" />
            <span className="text-white text-xs font-semibold">ISO Certified</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── 3. Stats ───────────────────────────────────────────────────────────────

const stats = [
  { value: "10M+", label: "Surveys Conducted", icon: FileText, color: "#2563EB" },
  { value: "1,100+", label: "Expert Researchers", icon: Users, color: "#1E40AF" },
  { value: "20+", label: "Cities Nationwide", icon: Globe, color: "#06B6D4" },
  { value: "15+", label: "Years Experience", icon: Award, color: "#7C3AED" },
];

function Stats() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-[#F8FAFC] rounded-2xl p-8 flex flex-col items-center text-center border border-[rgba(37,99,235,0.08)] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${s.color}15` }}
              >
                <s.icon size={22} style={{ color: s.color }} />
              </div>
              <p className="text-4xl font-bold text-[#111827] mb-1">{s.value}</p>
              <p className="text-sm text-[#6B7280] font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 4. Services ────────────────────────────────────────────────────────────

const services = [
  {
    icon: Search,
    title: "Consumer Insights",
    desc: "Understand what drives purchasing decisions with in-depth consumer behavior studies and segmentation analysis.",
  },
  {
    icon: BarChart3,
    title: "Brand Tracking",
    desc: "Monitor brand health, awareness, and perception shifts across target markets with continuous tracking panels.",
  },
  {
    icon: TrendingUp,
    title: "Competitive Intelligence",
    desc: "Map your competitive landscape with precision. Identify gaps, threats, and white-space opportunities.",
  },
  {
    icon: Database,
    title: "Data Analytics",
    desc: "Advanced statistical modeling, predictive analytics, and data visualization turning raw data into strategy.",
  },
  {
    icon: Globe,
    title: "Market Sizing",
    desc: "Quantify addressable markets with rigorous bottom-up and top-down methodologies trusted by investors.",
  },
  {
    icon: Lightbulb,
    title: "Product Research",
    desc: "Concept testing, product-market fit validation, and pricing sensitivity studies before you launch.",
  },
];

function Services() {
  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
        <div className="text-center mb-16">
          <SectionTag>What We Offer</SectionTag>
          <h2 className="text-4xl font-bold text-[#111827] mb-4">
            Research Services Built for Scale
          </h2>
          <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
            From exploratory qualitative work to large-scale quantitative studies,
            our service portfolio covers every stage of the research lifecycle.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="bg-white rounded-2xl p-8 border border-[rgba(37,99,235,0.08)] shadow-sm group hover:shadow-[0_8px_32px_rgba(37,99,235,0.12)] hover:-translate-y-1 transition-all duration-200"
            >
              <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] flex items-center justify-center mb-5 group-hover:bg-[#2563EB] transition-colors duration-200">
                <s.icon
                  size={22}
                  className="text-[#2563EB] group-hover:text-white transition-colors duration-200"
                />
              </div>
              <h3 className="text-[18px] font-semibold text-[#111827] mb-3">
                {s.title}
              </h3>
              <p className="text-[#6B7280] text-sm leading-relaxed mb-5">{s.desc}</p>
              <Btn variant="ghost" className="text-sm px-0 gap-1.5 hover:gap-2.5 transition-all">
                Learn More <ChevronRight size={15} />
              </Btn>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 5. Why Choose Us ───────────────────────────────────────────────────────

const features = [
  {
    icon: Shield,
    title: "Rigorous Quality",
    desc: "Multi-layer validation protocols ensure data accuracy across every project we deliver.",
  },
  {
    icon: Globe,
    title: "Nationwide Coverage",
    desc: "A network spanning 20+ cities with trained field interviewers and digital panel access.",
  },
  {
    icon: Clock,
    title: "Fast Turnaround",
    desc: "Agile research delivery — most projects completed within 4-6 weeks without cutting corners.",
  },
  {
    icon: Target,
    title: "Experienced Team",
    desc: "1,100+ researchers with domain expertise across healthcare, finance, FMCG, and tech.",
  },
];

function WhyUs() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16 grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative rounded-2xl overflow-hidden order-2 lg:order-1">
          <img
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=680&h=560&fit=crop&auto=format"
            alt="Research team collaboration"
            className="w-full h-[480px] object-cover bg-[#DBEAFE]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/30 to-transparent rounded-2xl" />
          <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur rounded-xl p-4 flex items-center gap-3 shadow-lg">
            <div className="w-9 h-9 rounded-lg bg-[#EFF6FF] flex items-center justify-center">
              <Award size={18} className="text-[#2563EB]" />
            </div>
            <div>
              <p className="text-xs text-[#6B7280]">Industry Recognition</p>
              <p className="text-sm font-semibold text-[#111827]">ESOMAR Member 2024</p>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <SectionTag>Why Insightify</SectionTag>
          <h2 className="text-4xl font-bold text-[#111827] mb-4 leading-tight">
            The Standard for B2B Market Research
          </h2>
          <p className="text-[#6B7280] text-lg mb-10 leading-relaxed">
            We combine methodological rigor with cutting-edge technology to deliver
            insights that move the needle — not just fill a slide deck.
          </p>
          <div className="grid sm:grid-cols-2 gap-5">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-[#F8FAFC] rounded-2xl p-6 border border-[rgba(37,99,235,0.08)] hover:border-[#2563EB]/20 hover:shadow-sm transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] flex items-center justify-center mb-4">
                  <f.icon size={18} className="text-[#2563EB]" />
                </div>
                <h4 className="font-semibold text-[#111827] mb-2">{f.title}</h4>
                <p className="text-sm text-[#6B7280] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── 6. Process ─────────────────────────────────────────────────────────────

const steps = [
  { n: "01", title: "Understand Requirements", desc: "Deep-dive briefing sessions to align on objectives, timelines, and success metrics." },
  { n: "02", title: "Research Planning", desc: "Design methodology, sample structure, questionnaire, and field execution plan." },
  { n: "03", title: "Data Collection", desc: "Multi-modal data collection — online panels, CATI, F2F, focus groups, ethnography." },
  { n: "04", title: "Analysis", desc: "Statistical analysis, cross-tabulation, regression modeling, and thematic coding." },
  { n: "05", title: "Final Report", desc: "Executive-ready deliverables with actionable recommendations and data visualization." },
];

function Process() {
  return (
    <section className="py-24 bg-[#111827] relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%232563EB%22 fill-opacity=%220.04%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-60" />
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
        <div className="text-center mb-16">
          <SectionTag>How We Work</SectionTag>
          <h2 className="text-4xl font-bold text-white mb-4">Our Research Process</h2>
          <p className="text-[#9CA3AF] text-lg max-w-2xl mx-auto">
            A proven five-step framework refined over 15 years of enterprise research delivery.
          </p>
        </div>
        {/* Desktop timeline */}
        <div className="hidden lg:flex items-start gap-0">
          {steps.map((s, i) => (
            <div key={s.n} className="flex-1 relative">
              <div className="flex items-center">
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-[#2563EB] flex items-center justify-center font-bold text-white text-sm shadow-[0_0_0_4px_rgba(37,99,235,0.2)]">
                    {s.n}
                  </div>
                </div>
                {i < steps.length - 1 && (
                  <div className="flex-1 h-px bg-gradient-to-r from-[#2563EB] to-[#1E40AF] mx-2 opacity-40" />
                )}
              </div>
              <div className="mt-5 pr-4">
                <h4 className="font-semibold text-white mb-2 text-sm">{s.title}</h4>
                <p className="text-[#9CA3AF] text-xs leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
        {/* Mobile stacked */}
        <div className="lg:hidden flex flex-col gap-6">
          {steps.map((s) => (
            <div key={s.n} className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-[#2563EB] flex items-center justify-center font-bold text-white text-xs shrink-0 mt-0.5">
                {s.n}
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">{s.title}</h4>
                <p className="text-[#9CA3AF] text-sm leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 7. Industries ──────────────────────────────────────────────────────────

const industries = [
  { icon: HeartPulse, label: "Healthcare", color: "#EF4444" },
  { icon: Building2, label: "Banking", color: "#2563EB" },
  { icon: ShoppingBag, label: "FMCG", color: "#F59E0B" },
  { icon: Car, label: "Automotive", color: "#111827" },
  { icon: Store, label: "Retail", color: "#10B981" },
  { icon: Wifi, label: "Telecom", color: "#6366F1" },
  { icon: Landmark, label: "Government", color: "#1E40AF" },
  { icon: GraduationCap, label: "Education", color: "#06B6D4" },
];

function Industries() {
  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
        <div className="text-center mb-16">
          <SectionTag>Sector Expertise</SectionTag>
          <h2 className="text-4xl font-bold text-[#111827] mb-4">Industries We Serve</h2>
          <p className="text-[#6B7280] text-lg max-w-2xl mx-auto">
            Specialized domain knowledge across eight verticals means we speak your language and understand your market dynamics.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {industries.map((ind) => (
            <div
              key={ind.label}
              className="bg-white rounded-2xl p-6 flex flex-col items-center text-center border border-[rgba(37,99,235,0.08)] shadow-sm hover:shadow-md hover:-translate-y-1 cursor-pointer group transition-all duration-200"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-200"
                style={{ background: `${ind.color}12` }}
              >
                <ind.icon size={22} style={{ color: ind.color }} />
              </div>
              <p className="text-xs font-semibold text-[#374151] group-hover:text-[#2563EB] transition-colors">
                {ind.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 8. Testimonials ────────────────────────────────────────────────────────

const testimonials = [
  {
    name: "Priya Sharma",
    role: "VP Strategy, Reliance Industries",
    photo: "2220/3267219",
    rating: 5,
    review:
      "Insightify delivered a 12-market consumer study in under five weeks. The depth of analysis and the executive-ready report format saved us months of internal work. We expanded the engagement immediately.",
    company: "Reliance Industries",
  },
  {
    name: "James Kowalski",
    role: "CMO, HDFC Bank",
    photo: "2182/3867892",
    rating: 5,
    review:
      "Their brand equity tracker has become an indispensable part of our quarterly planning cycle. The panel quality and the consistency of methodology quarter-over-quarter is best in class.",
    company: "HDFC Bank",
  },
  {
    name: "Ananya Krishnan",
    role: "Head of Insights, Tata Consumer Products",
    photo: "2220/2340645",
    rating: 5,
    review:
      "We've worked with several research agencies. Insightify stands apart on rigour, turnaround, and the quality of strategic synthesis. They don't just present data — they tell you what to do with it.",
    company: "Tata Consumer",
  },
];

function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
        <div className="text-center mb-16">
          <SectionTag>Client Stories</SectionTag>
          <h2 className="text-4xl font-bold text-[#111827] mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-[#6B7280] text-lg max-w-xl mx-auto">
            Don't take our word for it — hear from the enterprise leaders who rely on our research every quarter.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-[#F8FAFC] rounded-2xl p-8 border border-[rgba(37,99,235,0.08)] flex flex-col hover:shadow-[0_8px_32px_rgba(37,99,235,0.1)] hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="flex items-center gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={14} className="text-[#F59E0B] fill-[#F59E0B]" />
                ))}
              </div>
              <p className="text-[#374151] text-sm leading-relaxed flex-1 mb-6 italic">
                "{t.review}"
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-[rgba(37,99,235,0.08)]">
                <img
                  src={`https://images.unsplash.com/photo-${t.photo}?w=48&h=48&fit=crop&auto=format`}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover bg-[#DBEAFE]"
                />
                <div>
                  <p className="font-semibold text-[#111827] text-sm">{t.name}</p>
                  <p className="text-xs text-[#6B7280]">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 9. FAQ ─────────────────────────────────────────────────────────────────

const faqs = [
  {
    q: "How long does a typical market research project take?",
    a: "Project timelines vary by scope. A standard quantitative survey study (n=1000) typically takes 3-5 weeks from brief to delivery. Qualitative studies with focus groups or IDIs can be completed in 2-3 weeks. Complex multi-country studies may require 8-12 weeks.",
  },
  {
    q: "What methodologies do you support?",
    a: "We support the full spectrum: CATI, CAPI, CAWI (online surveys), F2F interviews, focus group discussions (FGDs), in-depth interviews (IDIs), ethnography, mystery shopping, and secondary research. We recommend the right mix based on your research objectives.",
  },
  {
    q: "How do you ensure data quality and accuracy?",
    a: "We employ multi-layer quality controls including response validation algorithms, back-check interviews (10% of sample), data consistency checks, and experienced supervisor review. Our data accuracy rate is consistently above 98.5% across all projects.",
  },
  {
    q: "Do you offer syndicated research reports?",
    a: "Yes. We maintain a library of 200+ syndicated reports across our key verticals, available for immediate purchase. Custom omnibus surveys are also available weekly for cost-efficient one-off questions.",
  },
  {
    q: "What is your pricing model?",
    a: "Pricing is project-based and depends on methodology, sample size, geography, and deliverable depth. We provide detailed proposals within 48 hours of receiving your brief. Volume agreements and retainer packages are available for ongoing research needs.",
  },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-16 items-start">
          <div>
            <SectionTag>FAQs</SectionTag>
            <h2 className="text-4xl font-bold text-[#111827] mb-4 leading-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-[#6B7280] text-lg leading-relaxed mb-6">
              Everything you need to know about working with Insightify. Can't find your answer?
            </p>
            <Btn variant="primary">
              Talk to Our Team <ArrowRight size={16} />
            </Btn>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-[rgba(37,99,235,0.08)] overflow-hidden shadow-sm"
              >
                <button
                  className="w-full flex items-center justify-between p-6 text-left gap-4 hover:bg-[#EFF6FF]/50 transition-colors"
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  <span className="font-semibold text-[#111827] text-sm">{faq.q}</span>
                  <ChevronDown
                    size={18}
                    className={`text-[#2563EB] shrink-0 transition-transform duration-200 ${open === i ? "rotate-180" : ""}`}
                  />
                </button>
                {open === i && (
                  <div className="px-6 pb-6">
                    <p className="text-[#6B7280] text-sm leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── 10. Blog ───────────────────────────────────────────────────────────────

const posts = [
  {
    photo: "1560472354-b33ff0c44a43",
    tag: "Consumer Behavior",
    title: "How Post-Pandemic Value Shifts Are Reshaping FMCG Category Priorities",
    desc: "New data from our 2024 Consumer Sentiment Index reveals five durable behavioral changes that will define the next decade of fast-moving goods.",
    date: "June 12, 2025",
    readTime: "7 min read",
  },
  {
    photo: "1551434678-e076c223a692",
    tag: "Brand Strategy",
    title: "Why Brand Tracking Alone Is No Longer Enough in Competitive Markets",
    desc: "The limitations of traditional brand equity measurement and why leading CMOs are moving to integrated perception-performance frameworks.",
    date: "May 29, 2025",
    readTime: "5 min read",
  },
  {
    photo: "1504868584819-f8e8b4b6d7e3",
    tag: "Research Methods",
    title: "AI-Augmented Qualitative Research: Promise, Pitfalls, and Best Practices",
    desc: "How to responsibly integrate LLM-assisted analysis into IDI and focus group workflows without sacrificing interpretive depth.",
    date: "May 14, 2025",
    readTime: "9 min read",
  },
];

function Blog() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-16">
          <div>
            <SectionTag>Insights & Perspectives</SectionTag>
            <h2 className="text-4xl font-bold text-[#111827]">Latest from Our Researchers</h2>
          </div>
          <Btn variant="secondary">
            View All Articles <ArrowRight size={16} />
          </Btn>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((p) => (
            <article
              key={p.title}
              className="bg-[#F8FAFC] rounded-2xl overflow-hidden border border-[rgba(37,99,235,0.08)] shadow-sm hover:shadow-[0_8px_32px_rgba(37,99,235,0.1)] hover:-translate-y-1 transition-all duration-200 group cursor-pointer"
            >
              <div className="overflow-hidden h-48 bg-[#DBEAFE]">
                <img
                  src={`https://images.unsplash.com/photo-${p.photo}?w=560&h=280&fit=crop&auto=format`}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <span className="text-xs font-semibold text-[#2563EB] bg-[#EFF6FF] px-2.5 py-1 rounded-full">
                  {p.tag}
                </span>
                <h3 className="text-sm font-semibold text-[#111827] mt-3 mb-2 leading-snug line-clamp-2">
                  {p.title}
                </h3>
                <p className="text-xs text-[#6B7280] leading-relaxed mb-4 line-clamp-3">{p.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#9CA3AF]">{p.date} · {p.readTime}</span>
                  <Btn variant="ghost" className="text-xs px-0 gap-1 py-0">
                    Read More <ChevronRight size={13} />
                  </Btn>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 11. Contact ────────────────────────────────────────────────────────────

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16 grid lg:grid-cols-2 gap-16 items-start">
        {/* Left */}
        <div>
          <SectionTag>Get in Touch</SectionTag>
          <h2 className="text-4xl font-bold text-[#111827] mb-4 leading-tight">
            Let's Discuss Your Research Needs
          </h2>
          <p className="text-[#6B7280] text-lg leading-relaxed mb-10">
            Tell us about your research objectives and we'll respond within one business day with a tailored proposal.
          </p>
          <div className="space-y-6">
            {[
              { icon: Phone, label: "Phone", value: "+91 22 4896 7700" },
              { icon: Mail, label: "Email", value: "research@insightify.com" },
              { icon: MapPin, label: "Headquarters", value: "One Indiabulls Centre, Lower Parel, Mumbai 400013" },
            ].map((c) => (
              <div key={c.label} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] flex items-center justify-center shrink-0">
                  <c.icon size={18} className="text-[#2563EB]" />
                </div>
                <div>
                  <p className="text-xs text-[#6B7280] font-medium mb-0.5">{c.label}</p>
                  <p className="text-sm font-semibold text-[#111827]">{c.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right */}
        <div className="bg-white rounded-2xl p-8 border border-[rgba(37,99,235,0.08)] shadow-sm">
          {sent ? (
            <div className="flex flex-col items-center justify-center h-64 text-center gap-4">
              <div className="w-14 h-14 rounded-full bg-[#EFF6FF] flex items-center justify-center">
                <CheckCircle2 size={28} className="text-[#2563EB]" />
              </div>
              <h3 className="text-xl font-bold text-[#111827]">Message Received!</h3>
              <p className="text-[#6B7280] text-sm max-w-xs">
                Our research team will review your brief and respond within one business day.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { name: "name", label: "Full Name", placeholder: "Ananya Krishnan" },
                  { name: "email", label: "Work Email", placeholder: "ananya@company.com" },
                  { name: "company", label: "Company", placeholder: "Tata Consumer Products" },
                  { name: "phone", label: "Phone", placeholder: "+91 98765 43210" },
                ].map((f) => (
                  <div key={f.name}>
                    <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                      {f.label}
                    </label>
                    <input
                      type={f.name === "email" ? "email" : "text"}
                      name={f.name}
                      value={form[f.name as keyof typeof form]}
                      onChange={handle}
                      placeholder={f.placeholder}
                      required
                      className="w-full rounded-xl border border-[rgba(37,99,235,0.15)] bg-[#F8FAFC] px-4 py-3 text-sm text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] transition-all"
                    />
                  </div>
                ))}
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                  Research Brief / Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handle}
                  placeholder="Describe your research objectives, target audience, timelines, and any specific requirements..."
                  required
                  rows={5}
                  className="w-full rounded-xl border border-[rgba(37,99,235,0.15)] bg-[#F8FAFC] px-4 py-3 text-sm text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] transition-all resize-none"
                />
              </div>
              <Btn variant="primary" type="submit" className="w-full justify-center">
                Send Research Brief <ArrowRight size={16} />
              </Btn>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

// ─── 12. Footer ─────────────────────────────────────────────────────────────

function Footer() {
  const quickLinks = ["About Us", "Our Team", "Careers", "Press", "Privacy Policy", "Terms"];
  const serviceLinks = ["Consumer Insights", "Brand Tracking", "Competitive Intelligence", "Data Analytics", "Market Sizing", "Product Research"];
  return (
    <footer className="bg-[#111827] text-white pt-16 pb-8">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#2563EB] flex items-center justify-center">
                <BarChart3 size={18} className="text-white" />
              </div>
              <span className="font-bold text-lg">Insightify</span>
            </div>
            <p className="text-[#9CA3AF] text-sm leading-relaxed mb-6">
              India's leading B2B market research firm. Delivering intelligence that drives enterprise decisions since 2009.
            </p>
            <div className="flex gap-3">
              {[Twitter, Linkedin, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-[#2563EB] transition-colors duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>
          {/* Quick Links */}
          <div>
            <h5 className="font-semibold text-sm mb-4 text-white">Quick Links</h5>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l}>
                  <a href="#" className="text-[#9CA3AF] text-sm hover:text-white transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {/* Services */}
          <div>
            <h5 className="font-semibold text-sm mb-4 text-white">Services</h5>
            <ul className="space-y-2.5">
              {serviceLinks.map((l) => (
                <li key={l}>
                  <a href="#" className="text-[#9CA3AF] text-sm hover:text-white transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {/* Newsletter */}
          <div>
            <h5 className="font-semibold text-sm mb-4 text-white">Research Newsletter</h5>
            <p className="text-[#9CA3AF] text-sm mb-4 leading-relaxed">
              Monthly insights from our research desk. No spam, unsubscribe anytime.
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 rounded-xl bg-white/10 border border-white/15 px-3 py-2.5 text-sm text-white placeholder-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/50 focus:border-[#2563EB]"
              />
              <button
                type="submit"
                className="px-4 py-2.5 bg-[#2563EB] rounded-xl text-white text-sm font-semibold hover:bg-[#1E40AF] transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-8">
          <p className="text-[#6B7280] text-xs">
            © 2025 Insightify Research Pvt. Ltd. All rights reserved. ESOMAR Member.
          </p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Cookies"].map((l) => (
              <a key={l} href="#" className="text-[#6B7280] text-xs hover:text-white transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Root ────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="font-[Inter,sans-serif] min-h-screen bg-[#F8FAFC] antialiased">
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Services />
        <WhyUs />
        <Process />
        <Industries />
        <Testimonials />
        <FAQ />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
