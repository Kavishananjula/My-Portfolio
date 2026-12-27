import { Send, Award } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { PROFILE } from '../profile';
import heroWorkspace from '../assets/hero-workspace.jpg';

/* ---------- Social Brand Icons (Bottom Left of White Wave) ---------- */
function LinkedInBadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-white">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64c-.95 0-1.66.71-1.66 1.66s.71 1.66 1.66 1.66 1.66-.71 1.66-1.66-.71-1.66-1.66-1.66z" />
    </svg>
  );
}

function GitHubBadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-white">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

/* ---------- Tech Stack SVG Logos (Bottom Right of White Wave) ---------- */
function ReactLogo() {
  return (
    <svg viewBox="-11.5 -10.23174 23 20.46348" className="w-6 h-6">
      <circle cx="0" cy="0" r="2.05" fill="#00D8FF" />
      <g stroke="#00D8FF" strokeWidth="1.1" fill="none">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  );
}

function NextJsLogo() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6">
      <circle cx="12" cy="12" r="10.5" fill="#0f172a" />
      <path
        d="M8.6 16.5V7.8l7.9 10.2a10 10 0 0 1-1.5.9L9.8 11.7v4.8H8.6zm5.7-8.7h1.2v5.4l-1.2-1.6V7.8z"
        fill="#ffffff"
      />
    </svg>
  );
}

function LaravelLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#FF2D20" strokeWidth="1.5" strokeLinejoin="round" className="w-6 h-6">
      <path d="M3.5 7.5L8 5l4.5 2.5v5.8l4.5-2.5L21 13.2l-4.5 2.5v4.3L12 22.5l-4.5-2.5v-5.8L3.5 12V7.5z" />
      <path d="M3.5 7.5L8 10l4.5-2.5M8 10v10M12.5 13.3l4.5 2.4M16.5 15.7L21 13.2M12 22.5v-4.3l4.5-2.5" />
    </svg>
  );
}

function NodeJsLogo() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6">
      <path
        d="M12 2l8.66 5v10L12 22l-8.66-5V7L12 2z"
        fill="none"
        stroke="#539E43"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <text x="12" y="14.5" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#539E43" fontFamily="sans-serif">
        JS
      </text>
    </svg>
  );
}

function PythonLogo() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6">
      <path
        d="M11.9 3C8.5 3 8.8 4.5 8.8 4.5v2.2h3.2v.7H6.8S4 7.1 4 10.6s2.4 3.4 2.4 3.4h1.4v-1.7s-.1-2.4 2.3-2.4h4s2.2 0 2.2-2.2V4.9S16.7 3 11.9 3zm-1.8 1.3a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5z"
        fill="#3776AB"
      />
      <path
        d="M12.1 21c3.4 0 3.1-1.5 3.1-1.5v-2.2H12v-.7h5.2s2.8.3 2.8-3.2-2.4-3.4-2.4-3.4h-1.4v1.7s.1 2.4-2.3 2.4h-4s-2.2 0-2.2 2.2v2.8S7.3 21 12.1 21zm1.8-1.3a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5z"
        fill="#FFD43B"
      />
    </svg>
  );
}

function FlutterLogo() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6">
      <path d="M14.3 3L5 12.3l2.8 2.8L19.9 3h-5.6z" fill="#47C5FB" />
      <path d="M14.3 11.4l-5 5L12.1 19.2l7.8-7.8h-5.6z" fill="#00B5F8" />
      <path d="M12.1 19.2l2.2 2.2h5.6l-5-5-2.8 2.8z" fill="#00569E" />
    </svg>
  );
}

function MySQLLogo() {
  return (
    <svg viewBox="0 0 32 24" className="w-7 h-6">
      <path
        d="M23.5 11.5c-1.8-1.9-3.9-2.8-6.4-2.8-1.4 0-2.8.3-4.1.9-.6-.8-1.6-1.4-2.8-1.6.9.7 1.3 1.4 1.5 2-.8.5-1.5 1.2-2.1 2-.9-.1-1.8 0-2.6.5 1-.1 1.7.1 2.2.5-.3.6-.5 1.3-.6 2 .5-.7 1.1-1.2 1.8-1.5.9.1 1.9-.2 2.9-.8 1.4-.9 2.9-1.3 4.4-1.2 1.8.1 3.4 1 4.6 2.5.4.5.8 1.1 1.1 1.8.4-.9.4-1.8-.3-3.3z"
        fill="#00758F"
      />
      <text x="16" y="21.5" textAnchor="middle" fontSize="6.5" fontWeight="800" fontFamily="sans-serif">
        <tspan fill="#00758F">My</tspan>
        <tspan fill="#F29111">SQL</tspan>
      </text>
    </svg>
  );
}

export default function Hero() {
  const { data } = usePortfolio();
  const hero = data.hero;
  const displayName = hero.name || PROFILE.name;
  const nameParts = displayName.trim().split(/\s+/);
  const firstName = nameParts[0] ?? displayName;
  const lastName = nameParts.slice(1).join(' ');
  const rolesLine = (hero.roles.length ? hero.roles : PROFILE.roles).join(' | ');
  const techStack = [
    { name: 'React', icon: ReactLogo },
    { name: 'Next.js', icon: NextJsLogo },
    { name: 'Laravel', icon: LaravelLogo },
    { name: 'Node.js', icon: NodeJsLogo },
    { name: 'Python', icon: PythonLogo },
    { name: 'Flutter', icon: FlutterLogo },
    { name: 'MySQL', icon: MySQLLogo },
  ];

  const socialLinks = [
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/kavishan-anjula-08a6bb260/', bg: 'bg-[#0A66C2]', icon: LinkedInBadgeIcon },
    { name: 'GitHub', href: 'https://github.com', bg: 'bg-[#181717]', icon: GitHubBadgeIcon },
  ];

  return (
    <section
      id="home"
      className="relative bg-[#02161e] text-white pt-16 sm:pt-[68px] overflow-hidden flex flex-col justify-between min-h-screen lg:h-screen lg:min-h-[610px] lg:max-h-[880px]"
    >
      {/* ============================================================
          BACKGROUND LAYERS (Deep Dark Teal + Geometric Shards + Workspace)
         ============================================================ */}
      {/* Base dark emerald-teal atmospheric gradient */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_24%_45%,rgba(0,229,117,0.14)_0%,rgba(4,41,51,0.72)_42%,rgba(2,18,26,1)_88%)]"
      />

      {/* Subtle diagonal dark geometric planes */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(125deg, transparent 35%, rgba(16, 185, 129, 0.08) 35.5%, rgba(16, 185, 129, 0.02) 55%, transparent 55.5%)',
        }}
      />

      {/* Right-side Dark Developer Workspace Image (Laptop + Plant + Mug) */}
      <div
        aria-hidden
        className="pointer-events-none hidden lg:block absolute top-0 right-0 w-[68%] xl:w-[64%] h-[92%] select-none overflow-hidden"
        style={{
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, #000 22%, #000 78%, transparent 100%)',
          maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, #000 22%, #000 78%, transparent 100%)',
        }}
      >
        <img
          src={heroWorkspace}
          alt=""
          className="w-full h-full object-cover object-right opacity-85"
          style={{
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.15) 24%, rgba(0,0,0,0.75) 55%, #000 84%)',
            maskImage:
              'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.15) 24%, rgba(0,0,0,0.75) 55%, #000 84%)',
          }}
        />
      </div>

      {/* Subtle emerald rim glow right above the right wave */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-10 right-16 w-[420px] h-[180px] rounded-full bg-[#00f078]/15 blur-[90px]"
      />

      {/* ============================================================
          MAIN HERO CONTENT CONTAINER
         ============================================================ */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-1 pb-0 flex-1 flex items-center">
        <div className="w-full h-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-end lg:items-center">
          
          {/* ==========================================================
              LEFT: Portrait + Glowing Tilted Green Card + Orbital Ring
             ========================================================== */}
          <div className="lg:col-span-4 flex justify-center lg:justify-start relative self-end -mb-14 sm:-mb-16 lg:-mb-20">
            <div className="relative w-[300px] sm:w-[350px] lg:w-[410px] xl:w-[450px] shrink-0 flex justify-center items-end">
              
              {/* Tilted Glowing Neon Emerald Backdrop Card */}
              <div
                aria-hidden
                className="absolute bottom-14 sm:bottom-16 left-1/2 -translate-x-1/2 w-[74%] h-[78%] rounded-[28px] bg-gradient-to-br from-[#4dff9e] via-[#07bd67] to-[#033d31] shadow-[0_0_65px_rgba(0,240,120,0.35)] border border-[#6effb1]/45 pointer-events-none"
                style={{
                  transform: 'perspective(900px) rotateY(14deg) rotateZ(-5deg) skewY(-3deg)',
                }}
              />

              {/* Portrait Cutout */}
              <div className="relative z-10 w-full select-none flex justify-center">
                <img
                  src={hero.photoUrl || PROFILE.photo}
                  alt={hero.name || PROFILE.name}
                  className="w-auto h-[370px] sm:h-[420px] lg:h-[72vh] lg:min-h-[430px] lg:max-h-[580px] max-w-none object-contain object-bottom drop-shadow-[0_18px_35px_rgba(0,0,0,0.65)]"
                />
              </div>
            </div>
          </div>

          {/* ==========================================================
              CENTER-RIGHT: Greeting, Name, Tagline Brush, CTAs & Stats
             ========================================================== */}
          <div className="lg:col-span-8 flex flex-col items-start text-left pb-4 sm:pb-6 lg:pb-8 lg:pl-8 xl:pl-10 relative z-20">
            
            {/* "Hi, I'm" Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/15 backdrop-blur-md mb-2">
              <span className="w-2 h-2 rounded-full bg-[#00f078] shadow-[0_0_8px_#00f078]" />
              <span className="text-xs font-medium text-white/90 tracking-wide">Hi, I'm</span>
            </div>

            {/* Name + Radiating Green Rays */}
            <div className="relative inline-block">
              <h2 className="text-4xl sm:text-5xl xl:text-[52px] font-display font-black tracking-tight leading-[1.05]">
                <span className="text-white">{firstName} </span>
                {lastName ? <span className="text-[#00f078]">{lastName}</span> : null}
              </h2>

              {/* 3 Sharp Neon Green Spark Lines at Top-Right of Name */}
              <svg
                aria-hidden
                viewBox="0 0 36 36"
                className="pointer-events-none absolute -top-4 -right-8 w-7 h-7 sm:w-8 sm:h-8"
              >
                <line x1="6" y1="20" x2="12" y2="6" stroke="#00f078" strokeWidth="2.6" strokeLinecap="round" />
                <line x1="12" y1="24" x2="26" y2="12" stroke="#00f078" strokeWidth="2.6" strokeLinecap="round" />
                <line x1="14" y1="30" x2="30" y2="28" stroke="#00f078" strokeWidth="2.6" strokeLinecap="round" />
              </svg>
            </div>

            {/* Role Line */}
            <p className="mt-1.5 text-base sm:text-lg md:text-xl text-white font-semibold tracking-wide">
              {rolesLine.split(' | ').map((role, idx, arr) => (
                <span key={role}>
                  {role}
                  {idx < arr.length - 1 ? <span className="mx-2.5 text-white/50">|</span> : null}
                </span>
              ))}
            </p>

            {/* Headline: "I turn bold ideas into digital experiences" with Painted Neon Brush Stroke */}
            <h1 className="mt-3 text-2xl sm:text-3xl xl:text-[32px] font-display font-extrabold tracking-tight leading-[1.2] text-white">
              <span className="block">I turn bold ideas into</span>
              <span className="relative inline-block mt-1 px-3.5 sm:px-4 py-0.5">
                {/* Neon Green Brush Stroke SVG */}
                <svg
                  aria-hidden
                  viewBox="0 0 420 74"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 w-[104%] h-[108%] -left-[2%] -top-[4%] drop-shadow-[0_0_22px_rgba(0,240,120,0.45)]"
                >
                  <path
                    d="M16 14 C85 8, 280 5, 398 11 L412 16 L397 22 L416 30 L401 38 L414 48 L394 56 C300 66, 95 67, 18 62 L5 53 L19 44 L4 35 L20 26 L7 19 Z"
                    fill="#00f078"
                  />
                </svg>
                <span className="relative z-10 text-[#021e17] font-black">
                  digital experiences
                </span>
              </span>
            </h1>

            {/* Narrative Paragraph */}
            <p className="mt-3 text-xs sm:text-sm md:text-[14.5px] text-slate-300/90 leading-relaxed max-w-xl">
              I design and develop modern websites, powerful web applications, and innovative mobile experiences that solve real-world problems and create lasting impact.
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-4 flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 bg-[#00f078] hover:bg-[#22ff91] text-[#021d15] font-bold text-xs sm:text-sm px-6 sm:px-7 py-2.5 sm:py-3 rounded-full shadow-[0_0_26px_rgba(0,240,120,0.45)] transition-all hover:scale-105"
              >
                <Send className="w-4 h-4 stroke-[2.3] fill-[#021d15]" />
                <span>Let's Talk</span>
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* ============================================================
          BOTTOM WHITE ORGANIC WAVE + SOCIAL LINKS + TECH STACK BAR
         ============================================================ */}
      <div className="relative z-30 w-full mt-auto">
        {/* Flowing White Wave Transition SVG */}
        <svg
          aria-hidden
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="block w-full h-8 sm:h-11 md:h-12 -mb-px pointer-events-none"
        >
          <path
            d="M0,16 C140,-4 290,50 480,60 C740,74 1080,44 1440,8 L1440,80 L0,80 Z"
            fill="#ffffff"
          />
        </svg>

        {/* Bottom White Strip Content */}
        <div className="bg-white w-full pb-4 pt-0.5 px-5 sm:px-8 lg:px-12">
          <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-5">
            
            {/* Left: Social Media Badges + 2.5+ Years of Experience */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-4">
              <div className="flex items-center gap-2.5">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full ${social.bg} flex items-center justify-center shadow-sm hover:scale-110 transition-transform`}
                  >
                    <social.icon />
                  </a>
                ))}
              </div>

              <div className="h-7 w-px bg-slate-200 hidden sm:block" aria-hidden />

              {/* Moved Experience Stat Badge */}
              <div className="inline-flex items-center gap-2.5 rounded-xl bg-white border border-slate-200/90 px-3.5 py-1.5 shadow-[0_4px_16px_rgba(10,25,56,0.06)]">
                <Award className="w-5 h-5 text-[#059669] shrink-0 stroke-[2]" />
                <div className="flex items-baseline gap-1.5">
                  <span className="text-base sm:text-lg font-display font-black text-[#0a1938] leading-none">2.5+</span>
                  <span className="text-[11px] sm:text-xs text-slate-600 font-semibold whitespace-nowrap">
                    Years of Experience
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Tech I Work With + 7 White Icon Cards */}
            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3 sm:gap-3.5">
              <span className="text-xs sm:text-sm font-display font-bold text-[#0a1938] mr-1">
                Tech I Work With
              </span>
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
                {techStack.map((tech) => (
                  <div
                    key={tech.name}
                    title={tech.name}
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white border border-slate-100 shadow-[0_4px_16px_rgba(10,25,56,0.08)] flex items-center justify-center hover:-translate-y-1 transition-transform"
                  >
                    <tech.icon />
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
