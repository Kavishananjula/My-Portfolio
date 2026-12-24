import { useState, useEffect, useMemo, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { usePortfolio } from './context/PortfolioContext';
import type { MyProjectRecord, ProjectCategory } from './types/portfolio';
import { getAppIcon } from './lib/projectIcons';
import AdminPanel from './admin/AdminPanel';
import {
  Menu, X, Code2, Smartphone, ArrowRight,
  CheckCircle2, Award,
  Send, Mail, Phone, MapPin,
  Layers, Sparkles,
  Calendar, Building2, ExternalLink, Compass, Package,
  UtensilsCrossed, Leaf, Plane, Home, Search, ShoppingBag, User, FileText, BarChart3, Boxes, PlusSquare,
  Monitor, Settings, Check, ChevronLeft, ChevronRight, ChevronDown, Star
} from 'lucide-react';
import Hero from './components/Hero';
import laptopFrame from './assets/laptop-frame.png';
import sigiriyaHero from './assets/sigiriya-hero.jpg';
import srilankaBeachPalms from './assets/srilanka-beach-palms.jpg';
import isuruFood from './assets/isuru-food.jpg';
import bioenhanceRoots from './assets/bioenhance-roots.jpg';
import teaHills from './assets/tea-hills.jpg';
import nzSmartApiaryPreview from './assets/nz-smart-apiary-preview.png';
import sunwayDesktop from './assets/sunway-desktop.png';
import sunwayMobile from './assets/sunway-mobile.png';
import grandoceanDesktop from './assets/grandocean-desktop.png';
import grandoceanScroll from './assets/grandocean-scroll.png';
import ceylonluxeDesktop from './assets/ceylonluxe-desktop.jpg';

/* ============================
   BRAND MONOGRAM (KA)
============================ */
function BrandMonogram({ sizeClass = 'w-9 h-9 sm:w-10 sm:h-10' }: { sizeClass?: string }) {
  return (
    <div
      className={`${sizeClass} rounded-xl bg-gradient-to-br from-[#22ff91] via-[#00f078] to-[#059669] flex items-center justify-center shadow-[0_0_20px_rgba(0,240,120,0.35)] border border-white/25 transition-transform duration-300 group-hover:scale-105`}
    >
      <svg viewBox="0 0 36 36" fill="none" className="w-[74%] h-[74%]" aria-hidden>
        <path
          d="M7.5 10 V26 M15.5 10 L9 18 L16 26"
          stroke="#02161e"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19 26 L23.8 10 L28.6 26 M20.8 21.2 H26.8"
          stroke="#02161e"
          strokeWidth="3.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

/* ============================
   NAVBAR
============================ */
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { name: 'Home', href: '#home', active: true },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'About', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#02161e]/95 backdrop-blur-md border-b border-white/10 shadow-lg py-3' : 'bg-gradient-to-b from-[#02161e]/90 to-transparent py-3.5'}`}>
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2.5 group">
          <BrandMonogram />
          <div className="flex flex-col leading-none">
            <span className="font-display font-bold text-lg sm:text-xl text-white">Kavishan Anjula</span>
            <span className="text-[9px] tracking-[0.16em] text-[#00f078] font-mono font-semibold mt-0.5 uppercase">MOBILE &amp; WEB DEVELOPER</span>
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-3">
          {links.map((l) => (
            <a
              key={l.name}
              href={l.href}
              className={`px-3 py-1.5 text-sm font-medium transition-colors relative ${
                l.active
                  ? 'text-white font-semibold after:content-[""] after:absolute after:left-2 after:right-2 after:-bottom-0.5 after:h-[2px] after:bg-[#00f078] after:rounded-full'
                  : 'text-white/80 hover:text-[#00f078]'
              }`}
            >
              {l.name}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <a href="#contact" className="bg-[#00f078] hover:bg-[#22ff91] text-[#021d15] font-bold px-5 py-2 rounded-full text-sm flex items-center gap-2 whitespace-nowrap shadow-[0_0_22px_rgba(0,240,120,0.45)] transition-all hover:scale-105">
            Hire Me <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <button
          className="lg:hidden text-white"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-[#0a1938] border border-white/10 shadow-xl mx-4 mt-3 rounded-2xl p-4 flex flex-col gap-2">
          {links.map((l) => (
            <a key={l.name} href={l.href} onClick={() => setOpen(false)}
              className="px-4 py-3 text-white hover:text-[#00f078] hover:bg-white/10 rounded-lg transition-colors font-medium">
              {l.name}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)}
            className="bg-[#00f078] hover:bg-[#22ff91] text-[#021d15] font-bold px-5 py-3 rounded-full text-sm flex items-center justify-center gap-2 mt-2 shadow-[0_0_22px_rgba(0,240,120,0.45)] transition-all">
            Hire Me <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </nav>
  );
}

/* ============================
   SERVICES / MY PROJECTS SHOWCASE
============================ */
function GitHubSmallIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function isWebCategory(category: ProjectCategory): boolean {
  return category === 'web' || category === 'wordpress' || category === 'software';
}

interface PortfolioProjectItem extends MyProjectRecord {
  appIcon?: typeof UtensilsCrossed;
}

function enrichProject(record: MyProjectRecord): PortfolioProjectItem {
  return { ...record, appIcon: getAppIcon(record.appIconKey) };
}

function isWebFrameworkTech(framework: string | undefined, techName: string): boolean {
  if (!framework) return false;
  if (techName === framework) return true;
  const fw = framework.toLowerCase();
  const tn = techName.toLowerCase();
  if (fw.includes('laravel') && tn.includes('laravel')) return true;
  if (fw.includes('custom php') && tn === 'php') return true;
  if (fw.includes('wordpress') && tn.includes('wordpress')) return true;
  return false;
}

function Services() {
  const { data } = usePortfolio();
  const projectsList = useMemo(() => data.myProjects.map(enrichProject), [data.myProjects]);

  const [activeTab, setActiveTab] = useState<ProjectCategory>('web');
  const [selectedId, setSelectedId] = useState<string>('sunway-holidays');
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  useEffect(() => {
    if (!projectsList.some((p) => p.id === selectedId) && projectsList[0]) {
      setSelectedId(projectsList[0].id);
    }
  }, [projectsList, selectedId]);

  const categories: { id: ProjectCategory; label: string; icon: typeof Monitor }[] = [
    { id: 'web', label: 'Web Development', icon: Monitor },
    { id: 'mobile', label: 'Mobile App Development', icon: Smartphone },
    { id: 'wordpress', label: 'WordPress Development', icon: Layers },
    { id: 'software', label: 'Software Development', icon: Code2 },
  ];

  const filteredProjects = projectsList.filter((p) => p.category === activeTab);

  const activeProject =
    filteredProjects.find((p) => p.id === selectedId) ?? filteredProjects[0];

  const activeIndex = activeProject
    ? filteredProjects.findIndex((p) => p.id === activeProject.id)
    : -1;

  useEffect(() => {
    if (filteredProjects.length === 0) return;
    if (!filteredProjects.some((p) => p.id === selectedId)) {
      setSelectedId(filteredProjects[0].id);
    }
  }, [activeTab, filteredProjects, selectedId]);

  const handleTabChange = (tab: ProjectCategory) => {
    setActiveTab(tab);
    const nextList = projectsList.filter((p) => p.category === tab);
    if (nextList.length > 0) {
      setSelectedId(nextList[0].id);
    }
  };

  const handlePrev = () => {
    if (!filteredProjects.length || activeIndex < 0) return;
    const prevIdx = (activeIndex - 1 + filteredProjects.length) % filteredProjects.length;
    setSelectedId(filteredProjects[prevIdx].id);
  };

  const handleNext = () => {
    if (!filteredProjects.length || activeIndex < 0) return;
    const nextIdx = (activeIndex + 1) % filteredProjects.length;
    setSelectedId(filteredProjects[nextIdx].id);
  };

  return (
    <section id="services" className="relative py-20 sm:py-24 overflow-hidden bg-white text-[#0a1938]">
      <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8">
        {/* Header: "My Work" pill + Side-lined "My Projects" + Subtitle + Filter Bar */}
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-slate-200/90 shadow-2xs mb-3">
            <span className="w-5 h-5 rounded-full bg-[#059669] text-white flex items-center justify-center">
              <Layers className="w-3 h-3" />
            </span>
            <span className="text-xs font-bold text-[#0a1938]">My Work</span>
          </div>

          <div className="flex items-center justify-center gap-4 mb-2">
            <span className="h-px w-10 sm:w-16 bg-[#059669]/60" />
            <h2 className="font-display font-black leading-none text-3xl sm:text-4xl md:text-[42px] tracking-tight">
              <span className="text-[#0a1938]">My </span>
              <span className="text-[#059669]">Projects</span>
            </h2>
            <span className="h-px w-10 sm:w-16 bg-[#059669]/60" />
          </div>

          <p className="text-slate-600 leading-relaxed text-xs sm:text-sm md:text-[15px] max-w-lg">
            Engineered with obsession to detail across web, mobile, WordPress, and software platforms.
          </p>
        </div>

        {/* Category pills — full width row, no text crop */}
        <div className="mt-6 w-full flex justify-center px-2 sm:px-4">
          <div className="inline-flex flex-nowrap items-center justify-start sm:justify-center gap-1 sm:gap-1.5 p-1.5 rounded-full bg-white border border-slate-200/90 shadow-[0_8px_30px_rgba(10,25,56,0.06)] max-w-full overflow-x-auto scrollbar-hide">
            {categories.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 md:px-5 py-2 rounded-full text-[11px] sm:text-xs md:text-sm font-bold whitespace-nowrap transition-all shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#059669] text-white shadow-[0_6px_18px_rgba(5,150,105,0.35)]'
                      : 'text-[#0a1938] hover:text-[#059669] hover:bg-emerald-50/70'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span className="leading-none">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ============================================================
            ACTIVE PROJECT STAGE (Left Mockups + Right Full Details)
           ============================================================ */}
        {filteredProjects.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 px-6 py-14 text-center max-w-xl mx-auto">
            <p className="font-display font-bold text-lg text-[#0a1938]">
              {categories.find((tab) => tab.id === activeTab)?.label}
            </p>
            <p className="mt-2 text-sm text-slate-600">
              No projects in this category yet. Switch to Web Development or Mobile App Development to explore live work.
            </p>
          </div>
        ) : (
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* LEFT: Conditional Collage — 3 iPhones for Mobile Apps vs Scroll/Laptop/Phone for Web */}
          {activeProject.category === 'mobile' ? (
            <div className="lg:col-span-7 relative flex items-center justify-center min-h-[380px] sm:min-h-[450px] select-none">
              {/* Soft pale emerald backdrop circle */}
              <div
                aria-hidden
                className="pointer-events-none absolute w-[320px] sm:w-[440px] h-[320px] sm:h-[440px] rounded-full bg-emerald-100/55 blur-2xl"
              />

              <div className="relative z-10 flex items-center justify-center -space-x-6 sm:-space-x-7">
                {/* PHONE 1 (Left, Splash / Welcome Screen) */}
                <div className="hidden sm:block w-[165px] md:w-[185px] h-[340px] md:h-[380px] rounded-[28px] bg-[#0f172a] p-[5px] shadow-2xl -rotate-3 translate-y-4 relative z-10 border border-slate-600/60">
                  {activeProject.liveDesktopImg ? (
                    <div className="w-full h-full rounded-[23px] overflow-hidden relative">
                      <img
                        src={activeProject.liveDesktopImg}
                        alt={`${activeProject.title} Live Mobile Preview`}
                        className="absolute inset-0 w-full h-full object-cover object-top"
                      />
                      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-3 bg-slate-900 rounded-full z-20 pointer-events-none" />
                    </div>
                  ) : (
                  <div className={`w-full h-full rounded-[23px] bg-gradient-to-b ${activeProject.accentGradient ?? 'from-[#FB923C] to-[#EA580C]'} text-white overflow-hidden flex flex-col items-center justify-center p-4 text-center relative`}>
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-3 bg-slate-900 rounded-full" />
                    <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center mb-3 shadow-lg">
                      {activeProject.appIcon ? <activeProject.appIcon className="w-6 h-6 text-white" /> : <Smartphone className="w-6 h-6 text-white" />}
                    </div>
                    <div className="text-lg font-display font-black tracking-tight">{activeProject.title}</div>
                    <div className="text-[9px] text-white/90 mt-1 max-w-[120px] leading-snug">
                      {activeProject.subtitle}
                    </div>
                    {/* Subtle bottom wave curve */}
                    <svg viewBox="0 0 200 60" className="absolute bottom-0 left-0 right-0 w-full opacity-25 pointer-events-none" preserveAspectRatio="none">
                      <path d="M0,30 C50,5 120,55 200,20 L200,60 L0,60 Z" fill="#ffffff" />
                    </svg>
                  </div>
                  )}
                </div>

                {/* PHONE 2 (Center, Upright Prominent Home Screen) */}
                <div className="w-[210px] sm:w-[225px] md:w-[242px] h-[425px] sm:h-[455px] md:h-[480px] rounded-[32px] bg-[#0f172a] p-[6px] shadow-[0_28px_65px_rgba(10,25,56,0.28)] relative z-30 border border-slate-600/70">
                  <div className="w-full h-full bg-white rounded-[26px] overflow-hidden flex flex-col relative">
                    {activeProject.liveMobileImg ? (
                      <>
                        <img
                          src={activeProject.liveMobileImg}
                          alt={`${activeProject.title} Live Mobile Preview`}
                          className="absolute inset-0 w-full h-full object-cover object-top"
                        />
                        <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-14 h-3 bg-slate-900 rounded-full z-20 pointer-events-none" />
                      </>
                    ) : (
                      <>
                    {/* Status Bar + Dynamic Island */}
                    <div className="px-4 pt-2 pb-1 flex items-center justify-between text-[8px] font-bold text-slate-800 relative">
                      <span>9:41</span>
                      <div className="w-14 h-3 bg-slate-900 rounded-full" />
                      <span>5G</span>
                    </div>

                    {/* App Header Bar */}
                    <div className="px-3.5 py-1.5 flex items-center justify-between border-b border-slate-100">
                      <Menu className="w-3.5 h-3.5 text-slate-700" />
                      <div className="inline-flex items-center gap-1.5">
                        <span className={`w-5 h-5 rounded-md bg-gradient-to-br ${activeProject.accentGradient ?? 'from-[#FB923C] to-[#EA580C]'} text-white flex items-center justify-center`}>
                          {activeProject.appIcon ? <activeProject.appIcon className="w-3 h-3" /> : <Smartphone className="w-3 h-3" />}
                        </span>
                        <span className="text-[11px] font-display font-black text-[#0a1938]">{activeProject.title}</span>
                      </div>
                      <span className="w-3.5 h-3.5 rounded-full bg-slate-100 flex items-center justify-center text-[8px]">🔔</span>
                    </div>

                    {/* Hero Card Inside App */}
                    <div className={`mx-3 mt-2.5 rounded-2xl bg-gradient-to-r ${activeProject.accentGradient ?? 'from-[#FB923C] to-[#EA580C]'} p-3 text-white grid grid-cols-12 gap-2 items-center shadow-md`}>
                      <div className="col-span-7 text-left">
                        <div className="text-[11px] font-display font-black leading-tight">{activeProject.heroHeadline}</div>
                        <div className="text-[8px] text-white/90 mt-0.5">{activeProject.heroSubheadline}</div>
                      </div>
                      <div className="col-span-5">
                        <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white/80 shadow-sm mx-auto">
                          <img src={activeProject.bannerImg} alt={activeProject.title} className="w-full h-full object-cover" />
                        </div>
                      </div>
                    </div>

                    {/* Search Bar */}
                    <div className="mx-3 mt-2.5 rounded-xl bg-slate-100 px-2.5 py-1.5 flex items-center justify-between text-[8px] text-slate-400">
                      <span>Search {activeProject.title}...</span>
                      <Search className={`w-3 h-3 ${activeProject.accentText ?? 'text-[#F97316]'}`} />
                    </div>

                    {/* 4 Quick Category Items */}
                    <div className="px-3 mt-2.5 grid grid-cols-4 gap-1.5 text-center">
                      {(activeProject.mobileTags ?? ['Explore', 'Saved', 'Alerts', 'More']).map((tag, idx) => (
                        <div key={tag} className="flex flex-col items-center gap-1">
                          <div className="w-9 h-9 rounded-full overflow-hidden border border-slate-200 shadow-2xs">
                            <img
                              src={idx % 2 === 0 ? activeProject.bannerImg : activeProject.scenicImg}
                              alt=""
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <span className="text-[7px] font-bold text-[#0a1938] truncate max-w-full">{tag}</span>
                        </div>
                      ))}
                    </div>

                    {/* Popular Featured Card */}
                    <div className="px-3 mt-2.5 flex-1">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[9px] font-extrabold text-[#0a1938]">Popular Near You</span>
                        <span className={`text-[7.5px] font-bold ${activeProject.accentText ?? 'text-[#F97316]'}`}>See All</span>
                      </div>
                      <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2 flex items-center gap-2.5">
                        <img
                          src={activeProject.bannerImg}
                          alt=""
                          className="w-11 h-11 rounded-lg object-cover shrink-0"
                        />
                        <div className="text-left min-w-0">
                          <div className="text-[9px] font-extrabold text-[#0a1938] truncate">
                            {activeProject.mobilePopularTitle ?? activeProject.title}
                          </div>
                          <div className="text-[7.5px] text-slate-500 mt-0.5">★ 4.9 (1.2k) · Active</div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom App Navigation */}
                    <div className="border-t border-slate-100 bg-white px-3 py-2 flex items-center justify-around text-slate-400">
                      <div className={`flex flex-col items-center gap-0.5 ${activeProject.accentText ?? 'text-[#F97316]'}`}>
                        <Home className="w-3.5 h-3.5" />
                        <span className="text-[6.5px] font-bold">Home</span>
                      </div>
                      <div className="flex flex-col items-center gap-0.5">
                        <FileText className="w-3.5 h-3.5" />
                        <span className="text-[6.5px]">Orders</span>
                      </div>
                      <div className="flex flex-col items-center gap-0.5">
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span className="text-[6.5px]">Cart</span>
                      </div>
                      <div className="flex flex-col items-center gap-0.5">
                        <User className="w-3.5 h-3.5" />
                        <span className="text-[6.5px]">Profile</span>
                      </div>
                    </div>
                      </>
                    )}
                  </div>
                </div>

                {/* PHONE 3 (Right, Track / Live Status Screen) */}
                <div className="hidden md:block w-[170px] lg:w-[185px] h-[345px] lg:h-[385px] rounded-[28px] bg-[#0f172a] p-[5px] shadow-2xl rotate-3 translate-y-4 relative z-20 border border-slate-600/60">
                  {activeProject.liveTallImg ? (
                    <div className="w-full h-full rounded-[23px] overflow-hidden relative">
                      <img
                        src={activeProject.liveTallImg}
                        alt={`${activeProject.title} Live Mobile Preview`}
                        className="absolute inset-0 w-full h-full object-cover object-top"
                      />
                      <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-10 h-2.5 bg-slate-900 rounded-full z-20 pointer-events-none" />
                    </div>
                  ) : (
                  <div className="w-full h-full bg-white rounded-[23px] overflow-hidden flex flex-col relative">
                    <div className="px-3 pt-2 pb-1 flex items-center justify-between text-[7.5px] font-bold text-slate-800">
                      <span>9:41</span>
                      <div className="w-10 h-2.5 bg-slate-900 rounded-full" />
                      <span>LTE</span>
                    </div>
                    <div className="px-3 py-1.5 flex items-center gap-2 border-b border-slate-100">
                      <ChevronLeft className="w-3.5 h-3.5 text-slate-700" />
                      <span className="text-[10px] font-extrabold text-[#0a1938] truncate">
                        {activeProject.mobileTrackTitle ?? 'Live Status'}
                      </span>
                    </div>

                    {/* Visual Map / Route Preview Area */}
                    <div className="h-[46%] bg-slate-100 relative overflow-hidden">
                      <img src={activeProject.scenicImg} alt="" className="w-full h-full object-cover opacity-30" />
                      <svg viewBox="0 0 180 140" className="absolute inset-0 w-full h-full">
                        <path
                          d="M 45 100 L 75 65 L 125 75 L 135 35"
                          fill="none"
                          stroke="#F97316"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <circle cx="45" cy="100" r="6" fill="#059669" />
                        <circle cx="135" cy="35" r="6" fill="#F97316" />
                      </svg>
                    </div>

                    {/* Status Card & Step Progress */}
                    <div className="flex-1 p-3 flex flex-col justify-between bg-white text-center">
                      <div>
                        <div className="text-[10px] font-display font-black text-[#0a1938] leading-tight">
                          {activeProject.mobileStatusText ?? 'Active & Synced'}
                        </div>
                        <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[7px] font-bold">
                          Live Tracking
                        </span>

                        {/* 4 Progress Dots */}
                        <div className="mt-3 flex items-center justify-between px-1 relative">
                          <div className="absolute left-3 right-3 top-2 h-0.5 bg-slate-200" />
                          <div className="absolute left-3 w-[65%] top-2 h-0.5 bg-[#059669]" />
                          {[1, 2, 3, 4].map((step) => (
                            <span
                              key={step}
                              className={`relative z-10 w-4 h-4 rounded-full flex items-center justify-center text-[7px] font-bold ${
                                step <= 3 ? 'bg-[#059669] text-white' : 'bg-slate-200 text-slate-400'
                              }`}
                            >
                              ✓
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2 flex items-center justify-between">
                        <div className="text-left">
                          <div className="text-[8px] font-bold text-[#0a1938]">Kavishan Studio</div>
                          <div className="text-[6.5px] text-slate-500">Live App Module</div>
                        </div>
                        <span className="w-6 h-6 rounded-full bg-[#059669] text-white flex items-center justify-center text-[9px]">
                          ✓
                        </span>
                      </div>
                    </div>
                  </div>
                  )}
                </div>
              </div>
            </div>
          ) : activeProject.category === 'software' ? (
            /* SOFTWARE COLLAGE: Normal-size Laptop Screenshot + 2 Smaller Screenshots Below */
            <div className="lg:col-span-7 relative flex flex-col items-center justify-center gap-5 min-h-[380px] sm:min-h-[450px] select-none">
              {/* Main Laptop Mockup, Normal Size */}
              <div className="relative w-full max-w-[460px] drop-shadow-2xl">
                <div className="relative w-full aspect-[344/224]">
                  <div
                    className="absolute bg-white overflow-hidden rounded-t-[3px] z-0"
                    style={{ left: '14%', top: '4.8%', width: '72%', height: '68%' }}
                  >
                    {activeProject.liveDesktopImg ? (
                      <img
                        src={activeProject.liveDesktopImg}
                        alt={`${activeProject.title} Live Website Preview`}
                        className="absolute inset-0 w-full h-full object-cover object-top"
                      />
                    ) : (
                      <img
                        src={activeProject.bannerImg}
                        alt={activeProject.title}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <img
                    src={laptopFrame}
                    alt={activeProject.title}
                    className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none z-10"
                  />
                </div>
              </div>

              {/* 2 Smaller Screenshots Below */}
              <div className="flex items-center justify-center gap-4">
                {[
                  activeProject.liveTallImg ?? activeProject.bannerImg,
                  activeProject.liveMobileImg ?? activeProject.scenicImg,
                ].map((src, idx) => (
                  <div
                    key={idx}
                    onClick={() => src && setLightboxImg(src)}
                    className={`w-[190px] sm:w-[225px] h-[130px] sm:h-[150px] rounded-xl overflow-hidden border-2 border-[#0a1938] shadow-lg bg-slate-50 shrink-0 ${src ? 'cursor-zoom-in hover:scale-[1.03] transition-transform' : ''}`}
                  >
                    {src && (
                      <img
                        src={src}
                        alt={`${activeProject.title} Screenshot ${idx + 2}`}
                        className="w-full h-full object-cover object-top"
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Lightbox: click a screenshot above to view it full size (portaled to <body> so it always paints above the navbar) */}
              {lightboxImg && createPortal(
                <div
                  className="fixed inset-0 z-[200] bg-[#0a1938]/85 backdrop-blur-sm flex items-center justify-center p-6 cursor-zoom-out"
                  onClick={() => setLightboxImg(null)}
                >
                  <button
                    onClick={() => setLightboxImg(null)}
                    className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                    aria-label="Close"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  <img
                    src={lightboxImg}
                    alt="Full size preview"
                    className="max-w-full max-h-full rounded-xl shadow-2xl object-contain"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>,
                document.body
              )}
            </div>
          ) : (
            /* WEB COLLAGE: Tall Full-Page Scroll + Laptop + Mobile Preview */
            <div className="lg:col-span-7 relative flex items-center justify-center min-h-[340px] sm:min-h-[430px] select-none">
              <div className="relative w-full flex items-center justify-center lg:justify-start gap-3">
                {/* 1. Tall Full-Page Scroll Showcase Card (Leftmost) */}
                <div className="hidden sm:flex flex-col w-[225px] md:w-[250px] lg:w-[265px] h-[465px] md:h-[515px] lg:h-[545px] rounded-2xl bg-white border border-slate-200/90 shadow-[0_24px_55px_rgba(10,25,56,0.18)] overflow-hidden relative z-20 shrink-0">
                  {activeProject.liveTallImg ? (
                    <img
                      src={activeProject.liveTallImg}
                      alt={`${activeProject.title} Live Full Page Preview`}
                      className="absolute inset-0 w-full h-full object-cover object-top"
                    />
                  ) : activeProject.liveDesktopImg ? (
                    <div className="w-full h-full flex flex-col bg-[#FAF8F4]">
                      {/* Crisp HD Hero + Intro top slice from live site */}
                      <img
                        src={activeProject.liveDesktopImg}
                        alt={`${activeProject.title} Live Hero Preview`}
                        className="w-full shrink-0 object-cover object-top"
                      />

                      {/* Seamless Editorial Continuation matching live site design */}
                      <div className="px-3 py-2.5 bg-white border-t border-stone-100">
                        <div className="flex items-center justify-between mb-1.5">
                          <div>
                            <div className="text-[4.5px] tracking-[0.18em] uppercase text-[#C49A45] font-bold">CURATED EXPERIENCES</div>
                            <div className="text-[8.5px] font-serif font-bold text-[#1B1F23]">Exclusive Activities</div>
                          </div>
                          <span className="px-1.5 py-0.5 border border-[#C49A45]/60 text-[4.5px] uppercase tracking-wider text-[#8C6D23] font-semibold">
                            View All
                          </span>
                        </div>
                        <div className="grid grid-cols-3 gap-1.5">
                          <div className="rounded bg-[#FAF8F4] border border-stone-200/70 overflow-hidden">
                            <img src={sigiriyaHero} alt="" className="w-full h-11 object-cover" />
                            <div className="p-1 text-center">
                              <div className="text-[5.5px] font-bold text-[#1B1F23] truncate">Heritage &amp; Culture</div>
                              <div className="h-[1px] w-4 bg-[#C49A45] mx-auto mt-0.5" />
                            </div>
                          </div>
                          <div className="rounded bg-[#FAF8F4] border border-stone-200/70 overflow-hidden">
                            <img src={teaHills} alt="" className="w-full h-11 object-cover" />
                            <div className="p-1 text-center">
                              <div className="text-[5.5px] font-bold text-[#1B1F23] truncate">Hill Country Rail</div>
                              <div className="h-[1px] w-4 bg-[#C49A45] mx-auto mt-0.5" />
                            </div>
                          </div>
                          <div className="rounded bg-[#FAF8F4] border border-stone-200/70 overflow-hidden">
                            <img src={srilankaBeachPalms} alt="" className="w-full h-11 object-cover" />
                            <div className="p-1 text-center">
                              <div className="text-[5.5px] font-bold text-[#1B1F23] truncate">Coastal Escapes</div>
                              <div className="h-[1px] w-4 bg-[#C49A45] mx-auto mt-0.5" />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Deep Teal Maldives Split Section */}
                      <div className="grid grid-cols-12 flex-1 min-h-0">
                        <div className="col-span-5 bg-[#0D6E7A] text-white p-2.5 flex flex-col justify-center">
                          <div className="text-[4.5px] tracking-widest uppercase text-[#E6C77A] font-semibold">LUXURY COLLECTION</div>
                          <div className="text-[8.5px] font-serif font-bold leading-tight mt-0.5">Discover The Maldives</div>
                          <div className="text-[5px] text-white/80 mt-1 leading-snug">Overwater villas &amp; private turquoise lagoons.</div>
                          <span className="mt-2 inline-block w-fit bg-white text-[#0D6E7A] text-[4.5px] font-bold px-2 py-0.5 uppercase tracking-wider">
                            Explore Resorts
                          </span>
                        </div>
                        <div className="col-span-7 relative overflow-hidden">
                          <img src={srilankaBeachPalms} alt="" className="w-full h-full object-cover" />
                        </div>
                      </div>

                      {/* Clean Footer Strip */}
                      <div className="bg-[#F3EFE6] px-3 py-1.5 flex items-center justify-between text-[5.5px] text-[#57534E] border-t border-stone-200/70 shrink-0">
                        <span className="font-bold text-[#1B1F23]">Ceylon Luxe</span>
                        <span className="text-[#8C6D23] font-semibold">Sri Lanka &amp; Maldives</span>
                      </div>
                    </div>
                  ) : (
                    <>
                  {/* Top mini dark banner + floating search pill */}
                  <div className="h-12 relative overflow-visible shrink-0">
                    <img src={activeProject.bannerImg} alt="" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-[#0a1938]/55 flex items-center justify-between px-3 text-[7px] text-white font-bold">
                      <span className="truncate">{activeProject.shortTitle ?? activeProject.title}</span>
                      <span className="bg-[#facc15] text-[#0a1938] px-1.5 py-0.5 rounded-full text-[6px]">MENU</span>
                    </div>
                    <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-[82%] h-5 rounded-md bg-white border border-slate-200 shadow-sm px-2 flex items-center justify-between">
                      <span className="text-[5.5px] text-slate-400 truncate">Explore {activeProject.shortTitle ?? activeProject.title}</span>
                      <span className="bg-[#facc15] text-[#0a1938] text-[5px] font-bold px-2 py-0.5 rounded-full">Search</span>
                    </div>
                  </div>

                  {/* Inner Title Block + 3 Scenic Cards */}
                  <div className="pt-5 px-3 pb-2.5 text-center bg-white">
                    <div className="text-[12px] lg:text-[13px] font-display font-black text-[#059669] leading-tight uppercase">
                      {activeProject.heroSubheadline}
                    </div>
                    <p className="text-[6.5px] text-slate-500 mt-1 line-clamp-2 max-w-[90%] mx-auto">
                      {activeProject.desc}
                    </p>
                    <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                      <div className="h-14 rounded-md bg-slate-100 overflow-hidden shadow-2xs">
                        <img src={activeProject.bannerImg} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="h-16 -mt-1 rounded-md bg-slate-100 overflow-hidden shadow-sm">
                        <img src={activeProject.scenicImg} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="h-14 rounded-md bg-slate-100 overflow-hidden shadow-2xs">
                        <img src={srilankaBeachPalms} alt="" className="w-full h-full object-cover" />
                      </div>
                    </div>
                  </div>

                  {/* Middle Split Info Section */}
                  <div className="px-3 py-2 grid grid-cols-12 gap-2 items-center bg-slate-50/60 border-y border-slate-100">
                    <div className="col-span-5 text-left space-y-1">
                      <div className="text-[7px] font-extrabold text-[#0a1938] leading-tight">
                        Discover Highlights
                      </div>
                      <div className="w-10 h-14 mx-auto rounded-lg bg-sky-100/80 border border-sky-200/70 flex items-center justify-center">
                        <Compass className="w-5 h-5 text-[#059669]" />
                      </div>
                    </div>
                    <div className="col-span-7 grid grid-cols-2 gap-1.5">
                      <div className="rounded bg-white border border-slate-200/70 overflow-hidden p-1">
                        <img src={activeProject.bannerImg} alt="" className="w-full h-9 object-cover rounded-xs" />
                        <div className="text-[5.5px] font-bold text-[#0a1938] mt-1 truncate">Featured</div>
                      </div>
                      <div className="rounded bg-white border border-slate-200/70 overflow-hidden p-1">
                        <img src={activeProject.scenicImg} alt="" className="w-full h-9 object-cover rounded-xs" />
                        <div className="text-[5.5px] font-bold text-[#0a1938] mt-1 truncate">Popular</div>
                      </div>
                    </div>
                  </div>

                  {/* Full-Width Panoramic Feature Banner */}
                  <div className="relative h-20 lg:h-22 shrink-0 overflow-hidden">
                    <img src={activeProject.scenicImg} alt="" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-[#041d24]/60 flex flex-col items-center justify-center p-2 text-center">
                      <span className="text-[9px] font-display font-bold text-[#facc15] italic">Signature</span>
                      <span className="text-[11px] font-display font-black text-white leading-tight truncate max-w-full">
                        {activeProject.miniAccentTitle}
                      </span>
                    </div>
                  </div>

                  {/* Lower Explore Grid (5 mini cards + 3 wide cards) */}
                  <div className="flex-1 px-3 py-2.5 flex flex-col justify-between bg-white">
                    <div>
                      <div className="text-[7.5px] font-extrabold text-[#0a1938] mb-1.5">Browse Categories</div>
                      <div className="grid grid-cols-5 gap-1">
                        {[0, 1, 2, 3, 4].map((idx) => (
                          <div key={idx} className="h-11 rounded bg-slate-100 overflow-hidden border border-slate-200/70">
                            <img
                              src={idx % 3 === 0 ? activeProject.bannerImg : idx % 3 === 1 ? activeProject.scenicImg : srilankaBeachPalms}
                              alt=""
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-1.5 mt-2">
                      {[0, 1, 2].map((idx) => (
                        <div key={idx} className="h-14 rounded-md bg-slate-100 overflow-hidden border border-slate-200/70">
                          <img
                            src={idx === 0 ? activeProject.bannerImg : idx === 1 ? activeProject.scenicImg : sigiriyaHero}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Dark Navy Footer Strip */}
                  <div className="bg-[#0a1938] text-white/80 px-3 py-2.5 text-[6px] flex items-center justify-between shrink-0">
                    <span className="font-bold text-white truncate">{activeProject.shortTitle ?? activeProject.title}</span>
                    <span className="text-[#00f078]">● Live Preview</span>
                  </div>
                    </>
                  )}
                </div>

                {/* 2. Center Laptop Mockup with Project Website Screen */}
                <div className="relative flex-1 max-w-[460px] sm:-ml-6 z-10">
                  <div className="relative w-full aspect-[344/224] drop-shadow-2xl">
                    {/* Screen Layer */}
                    <div
                      className="absolute bg-white overflow-hidden rounded-t-[3px] z-0"
                      style={{ left: '14%', top: '4.8%', width: '72%', height: '68%' }}
                    >
                      {activeProject.liveDesktopImg ? (
                        <img
                          src={activeProject.liveDesktopImg}
                          alt={`${activeProject.title} Live Website Preview`}
                          className="absolute inset-0 w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="absolute inset-0 flex flex-col">
                          {/* Mini Navbar */}
                          <div className="bg-white border-b border-slate-100 px-2 py-1 flex items-center justify-between shrink-0">
                            <span className="text-[7px] font-black text-[#0a1938] truncate max-w-[95px]">
                              {activeProject.shortTitle ?? activeProject.title}
                            </span>
                            <div className="hidden sm:flex gap-1.5 text-[6px] text-slate-500 font-medium">
                              <span className="text-[#059669] font-bold">Home</span>
                              <span>Features</span>
                              <span>Explore</span>
                              <span>Contact</span>
                            </div>
                            <span className="bg-[#facc15] text-[#0a1938] text-[6px] font-bold px-1.5 py-0.5 rounded-full">
                              Explore
                            </span>
                          </div>

                          {/* Hero Area Inside Laptop */}
                          <div className="relative flex-1 overflow-hidden">
                            <img
                              src={activeProject.bannerImg}
                              alt={activeProject.title}
                              className="absolute inset-0 w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-[#071328]/85 via-[#071328]/50 to-transparent" />
                            <div className="relative z-10 h-full flex flex-col justify-center px-3 text-left">
                              <span className="text-[6.5px] font-mono uppercase tracking-wider text-[#facc15] font-bold">
                                {activeProject.subtitle}
                              </span>
                              <h4 className="text-[11px] sm:text-[13px] font-display font-black text-white leading-tight max-w-[165px]">
                                {activeProject.heroHeadline}
                              </h4>
                              <div className="mt-1.5 flex items-center gap-1.5">
                                <span className="bg-[#facc15] text-[#0a1938] text-[6px] font-bold px-2 py-0.5 rounded-full">
                                  Get Started
                                </span>
                                <span className="bg-white/20 text-white text-[6px] font-semibold px-2 py-0.5 rounded-full">
                                  Details
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Mini White Footer Strip inside laptop */}
                          <div className="bg-white px-2.5 py-1.5 text-center border-t border-slate-100">
                            <div className="text-[8px] font-display font-black text-[#059669] tracking-tight truncate">
                              {activeProject.heroSubheadline}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Laptop Frame Overlay */}
                    <img
                      src={laptopFrame}
                      alt={activeProject.title}
                      className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none z-10"
                    />
                  </div>
                </div>

                {/* 3. Mobile Responsive Preview Phone (Right Overlapping Corner) */}
                <div className="hidden md:flex w-[112px] h-[228px] rounded-[20px] bg-[#0f172a] p-[4px] shadow-[0_20px_45px_rgba(10,25,56,0.3)] -ml-14 mt-16 relative z-30 border border-slate-600/60 shrink-0">
                  <div className="w-full h-full bg-white rounded-[16px] overflow-hidden relative">
                    <div className="absolute top-1 left-1/2 -translate-x-1/2 w-8 h-2 bg-slate-900 rounded-full z-20 pointer-events-none" />
                    {(activeProject.liveMobileImg || activeProject.liveTallImg || activeProject.liveDesktopImg) ? (
                      <img
                        key={`${activeProject.id}-mockup3`}
                        src={activeProject.liveMobileImg || activeProject.liveTallImg || activeProject.liveDesktopImg}
                        alt={`${activeProject.title} Live Mobile Preview`}
                        className="absolute inset-0 w-full h-full object-cover object-top"
                      />
                    ) : (
                      <>
                        <div className="pt-4 px-2 pb-1.5 text-center bg-white border-b border-slate-100">
                          <div className="text-[7px] font-black text-[#059669] leading-tight uppercase truncate">
                            {activeProject.heroSubheadline}
                          </div>
                        </div>
                        <div className="p-1.5 grid grid-cols-2 gap-1 bg-white">
                          <div className="h-9 rounded overflow-hidden">
                            <img src={activeProject.bannerImg} alt="" className="w-full h-full object-cover" />
                          </div>
                          <div className="h-9 rounded overflow-hidden">
                            <img src={activeProject.scenicImg} alt="" className="w-full h-full object-cover" />
                          </div>
                        </div>
                        <div className="relative flex-1 mx-1.5 mb-1.5 rounded-lg overflow-hidden">
                          <img src={activeProject.bannerImg} alt="" className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-[#0a1938]/55 flex items-center justify-center p-1.5 text-center">
                            <span className="text-[8px] font-display font-bold text-white leading-tight">
                              {activeProject.miniAccentTitle}
                            </span>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* RIGHT: Full Selected Project Details */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-4">
            {/* Category Badge */}
            <div>
              <span className="inline-flex items-center gap-2 text-[10.5px] font-mono font-bold tracking-wider uppercase text-[#0a1938]">
                <span className="w-2 h-2 rounded-full bg-[#059669] shrink-0" />
                <span>{activeProject.badgeLabel}</span>
              </span>
            </div>

            {isWebCategory(activeProject.category) && activeProject.framework && (
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                  Framework
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#059669] text-white text-sm sm:text-base font-display font-extrabold tracking-tight shadow-[0_8px_24px_rgba(5,150,105,0.35)] ring-2 ring-[#059669]/25 ring-offset-2 ring-offset-white">
                  <Code2 className="w-4 h-4 sm:w-5 sm:h-5 opacity-90 shrink-0" />
                  {activeProject.framework}
                </span>
              </div>
            )}

            {/* Project Title (+ App Icon Badge for Mobile Projects) */}
            {activeProject.category === 'mobile' ? (
              <div className="flex items-center gap-3.5">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${activeProject.accentGradient ?? 'from-[#FB923C] to-[#EA580C]'} text-white flex items-center justify-center shadow-lg shrink-0`}>
                  {activeProject.appIcon ? <activeProject.appIcon className="w-7 h-7" /> : <Smartphone className="w-7 h-7" />}
                </div>
                <div>
                  <h3 className="font-display font-black text-2xl sm:text-3xl lg:text-[32px] text-[#0a1938] tracking-tight leading-none">
                    {activeProject.titleAccentPrefix && activeProject.title.startsWith(activeProject.titleAccentPrefix) ? (
                      <>
                        <span className={activeProject.accentText ?? 'text-[#F97316]'}>
                          {activeProject.titleAccentPrefix}
                        </span>
                        <span>{activeProject.title.slice(activeProject.titleAccentPrefix.length)}</span>
                      </>
                    ) : (
                      activeProject.title
                    )}
                  </h3>
                  <h4 className="font-display font-extrabold text-sm sm:text-base text-[#0a1938] mt-1">
                    {activeProject.subtitle}
                  </h4>
                </div>
              </div>
            ) : (
              <div>
                <h3 className="font-display font-black text-xl sm:text-2xl lg:text-[26px] text-[#0a1938] tracking-tight leading-snug">
                  {activeProject.title}
                </h3>
                <div className="mt-2 w-12 h-[3px] rounded-full bg-[#facc15]" />
              </div>
            )}

            {/* Project Subtitle & Description */}
            <div className="space-y-2">
              {activeProject.category !== 'mobile' && (
                <h4 className="font-display font-extrabold text-sm sm:text-base text-[#0a1938]">
                  {activeProject.subtitle}
                </h4>
              )}
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                {activeProject.desc}
              </p>
              {activeProject.desc2 && (
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {activeProject.desc2}
                </p>
              )}
            </div>

            {/* Frosted Key Features & Technologies Split Card */}
            <div className="rounded-2xl bg-slate-50/95 border border-slate-200/85 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 shadow-2xs">
              {/* Left Column: Key Features */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Settings className="w-4 h-4 text-[#059669]" />
                  <span className="text-xs sm:text-sm font-display font-extrabold text-[#0a1938]">
                    Key Features
                  </span>
                </div>
                <ul className="space-y-2">
                  {activeProject.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                      <Check className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5 stroke-[2.6]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Column: Technologies */}
              <div className="sm:border-l sm:border-slate-200/90 sm:pl-4">
                <div className="flex items-center gap-2 mb-3">
                  <Layers className="w-4 h-4 text-[#059669]" />
                  <span className="text-xs sm:text-sm font-display font-extrabold text-[#0a1938]">
                    Technologies
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeProject.techs.map((tech) => {
                    const isFramework =
                      isWebCategory(activeProject.category) &&
                      isWebFrameworkTech(activeProject.framework, tech.name);
                    return (
                      <span
                        key={tech.name}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs w-fit ${
                          isFramework
                            ? 'bg-[#059669] border-[#047857] text-white font-extrabold shadow-[0_6px_16px_rgba(5,150,105,0.3)] scale-[1.03]'
                            : `font-bold text-[#0a1938] shadow-2xs ${tech.pillBg}`
                        }`}
                      >
                        <span
                          className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                            isFramework ? 'bg-white/90 ring-2 ring-white/40' : tech.dotColor
                          }`}
                        />
                        <span>{tech.name}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Action Buttons: Live Demo + View Code */}
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <a
                href={activeProject.liveUrl}
                target={activeProject.liveUrl.startsWith('http') ? '_blank' : undefined}
                rel={activeProject.liveUrl.startsWith('http') ? 'noreferrer' : undefined}
                className="inline-flex items-center gap-2 bg-[#059669] hover:bg-[#047857] text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full shadow-[0_8px_20px_rgba(5,150,105,0.3)] transition-all hover:scale-105"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </a>

              <a
                href={activeProject.codeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 border border-slate-300 text-[#0a1938] font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full shadow-2xs transition-all hover:scale-105"
              >
                <GitHubSmallIcon />
                <span>View Code</span>
              </a>
            </div>
          </div>
        </div>
        )}

        {/* ============================================================
            BOTTOM INTERACTIVE LAPTOP THUMBNAIL STRIP
           ============================================================ */}
        {filteredProjects.length > 0 && (
        <div className="mt-12">
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Left Arrow */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous project"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-slate-200 shadow-sm hover:border-[#059669] text-slate-600 hover:text-[#059669] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Thumbnails Grid (Mobile App Icon Cards vs Laptop Thumbnails) */}
            <div
              className={`flex-1 grid gap-2.5 sm:gap-3 ${
                activeTab === 'mobile'
                  ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5'
                  : 'grid-cols-1 sm:grid-cols-3 max-w-3xl mx-auto'
              }`}
            >
              {filteredProjects.map((proj) => {
                const isSelected = proj.id === activeProject.id;

                if (proj.category === 'mobile') {
                  const IconComp = proj.appIcon ?? Smartphone;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => setSelectedId(proj.id)}
                      className={`group rounded-xl p-2.5 sm:p-3 flex items-center gap-2.5 text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-50/70 border-2 border-[#059669] shadow-[0_8px_24px_rgba(5,150,105,0.16)] -translate-y-0.5'
                          : 'bg-white border border-slate-200/90 hover:border-emerald-300 hover:shadow-sm'
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-xl bg-gradient-to-br ${proj.accentGradient ?? 'from-[#FB923C] to-[#EA580C]'} text-white flex items-center justify-center shadow-sm shrink-0 group-hover:scale-105 transition-transform`}
                      >
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div
                          className={`text-xs font-extrabold leading-tight truncate ${
                            isSelected ? 'text-[#059669]' : 'text-[#0a1938]'
                          }`}
                        >
                          {proj.title}
                        </div>
                        <div className="text-[10px] text-slate-500 font-medium truncate mt-0.5">
                          {proj.shortSubtitle ?? proj.subtitle}
                        </div>
                      </div>
                    </button>
                  );
                }

                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => setSelectedId(proj.id)}
                    className={`group rounded-xl p-2 sm:p-2.5 flex flex-col items-center text-center transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-50/70 border-2 border-[#059669] shadow-[0_8px_24px_rgba(5,150,105,0.16)] -translate-y-0.5'
                        : 'bg-white border border-slate-200/90 hover:border-emerald-300 hover:shadow-sm'
                    }`}
                  >
                    {/* Mini Laptop Frame Thumbnail */}
                    <div className="relative w-full max-w-[130px] aspect-[344/224] mb-1.5">
                      <div
                        className="absolute bg-slate-900 overflow-hidden z-0"
                        style={{ left: '14%', top: '5%', width: '72%', height: '67%' }}
                      >
                        <img
                          src={proj.liveDesktopImg ?? proj.bannerImg}
                          alt={proj.title}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                        />
                        {!proj.liveDesktopImg && (
                          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent flex items-end p-1">
                            <span className="text-[6px] font-bold text-white leading-tight truncate">
                              {proj.heroSubheadline}
                            </span>
                          </div>
                        )}
                      </div>
                      <img
                        src={laptopFrame}
                        alt=""
                        className="absolute inset-0 w-full h-full object-contain pointer-events-none z-10"
                      />
                    </div>

                    {/* Thumbnail Title */}
                    <span
                      className={`text-[10.5px] sm:text-[11px] font-bold leading-tight line-clamp-1 ${
                        isSelected ? 'text-[#059669]' : 'text-[#0a1938]'
                      }`}
                    >
                      {proj.shortTitle ?? proj.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Arrow */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next project"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-slate-200 shadow-sm hover:border-[#059669] text-slate-600 hover:text-[#059669] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Pagination Dots */}
          <div className="mt-5 flex items-center justify-center gap-1.5">
            {filteredProjects.map((proj) => {
              const isSelected = proj.id === activeProject.id;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setSelectedId(proj.id)}
                  aria-label={`Select ${proj.title}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    isSelected ? 'w-5 bg-[#059669]' : 'w-2 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              );
            })}
          </div>
        </div>
        )}
      </div>
    </section>
  );
}

/* ============================
   PROJECTS
============================ */
const NZ_TECH_STYLES = [
  { bg: 'bg-slate-100/90 border-slate-300/80', badgeBg: 'bg-[#0a1938] text-white' },
  { bg: 'bg-blue-50/90 border-blue-200/80', badgeBg: 'bg-[#3178C6] text-white' },
  { bg: 'bg-cyan-50/90 border-cyan-200/80', badgeBg: 'bg-[#087EA4] text-white' },
  { bg: 'bg-sky-50/90 border-sky-200/80', badgeBg: 'bg-[#06B6D4] text-white' },
  { bg: 'bg-emerald-50/90 border-emerald-200/80', badgeBg: 'bg-[#199900] text-white' },
  { bg: 'bg-teal-50/90 border-teal-200/80', badgeBg: 'bg-[#059669] text-white' },
  { bg: 'bg-amber-50/90 border-amber-200/80', badgeBg: 'bg-[#F59E0B] text-white' },
];

function Projects() {
  const { data } = usePortfolio();
  const { featured, showcase, sectionSubtitle } = data.latestProjects;
  const slides = showcase.mobileSlides?.length
    ? showcase.mobileSlides
    : [];
  const [slideIndex, setSlideIndex] = useState(0);
  const [sliderPaused, setSliderPaused] = useState(false);
  const activeSlide = slides[slideIndex] ?? slides[0];

  useEffect(() => {
    if (slides.length === 0) return;
    if (slideIndex >= slides.length) setSlideIndex(0);
  }, [slides.length, slideIndex]);

  useEffect(() => {
    if (slides.length <= 1 || sliderPaused) return;
    const timer = window.setInterval(() => {
      setSlideIndex((i) => (i + 1) % slides.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [slides.length, sliderPaused]);

  return (
    <section id="projects" className="relative pt-14 pb-24 bg-white overflow-hidden z-30">
      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header with Side Lines + Emerald Pill CTA */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-4 mb-2.5">
            <span className="h-px w-8 sm:w-12 bg-[#059669]/60" />
            <h2 className="font-display font-black text-3xl sm:text-4xl md:text-[42px] tracking-tight leading-none">
              <span className="text-[#0a1938]">Latest </span>
              <span className="text-[#059669]">Projects</span>
            </h2>
            <span className="h-px w-8 sm:w-12 bg-[#059669]/60" />
          </div>

          <p className="text-slate-600 text-sm sm:text-base max-w-lg">
            {sectionSubtitle}
          </p>
        </div>

        {/* PROJECT 1: NZ Smart Apiary – 2-Column Layout: Left Laptop Mockup + Vertical Divider + Right Project Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT COLUMN: Laptop Mockup with Live Preview */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center p-2 sm:p-4 w-full">
            <div className="relative z-10 w-full">
              <NzApiaryLaptopMockup previewImage={featured.laptopPreviewImage} liveUrl={featured.liveUrl} />
            </div>
          </div>

          {/* RIGHT COLUMN: NZ Smart Apiary Project Details */}
          <div className="lg:col-span-6 lg:border-l lg:border-slate-300/80 lg:pl-10 flex flex-col justify-center space-y-4">
            {/* Category Pill Badge */}
            <div>
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-slate-200/90 text-[11px] font-mono font-bold tracking-wider uppercase text-[#0a1938]">
                <Leaf className="w-3.5 h-3.5 text-[#059669] shrink-0" />
                <span>{featured.badgeLabel}</span>
              </span>
            </div>

            {/* Title */}
            <h3 className="font-display font-extrabold text-xl sm:text-2xl md:text-[27px] text-[#0a1938] leading-snug">
              {featured.title}
            </h3>

            {/* Paragraph 1 */}
            <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed">
              {featured.description1}
            </p>

            {/* Paragraph 2 */}
            <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed">
              {featured.description2}
            </p>

            {/* Technologies & Core Features Badges */}
            <div className="pt-1 space-y-3">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0a1938]">
                TECHNOLOGIES &amp; CORE FEATURES
              </div>

              {/* Row 1: Tech Badges */}
              <div className="flex flex-wrap items-center gap-2">
                {featured.techBadges.map((tech, idx) => {
                  const style = NZ_TECH_STYLES[idx % NZ_TECH_STYLES.length];
                  return (
                  <span
                    key={tech.name}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold text-[#0a1938] shadow-2xs ${style.bg}`}
                  >
                    <span className={`px-1 h-4 min-w-4 rounded text-[8.5px] font-black flex items-center justify-center leading-none ${style.badgeBg}`}>
                      {tech.label}
                    </span>
                    <span>{tech.name}</span>
                  </span>
                  );
                })}
              </div>

              {/* Row 2: Core Feature Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {featured.featurePills.map((feat) => (
                  <span
                    key={feat}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100/90 border border-slate-200/80 text-xs font-semibold text-[#0a1938]"
                  >
                    <span className="w-4 h-4 rounded-full bg-[#059669] text-white flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-3 h-3 stroke-[2.5]" />
                    </span>
                    <span>{feat}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Live URL Bar Card */}
            <div className="pt-2">
              <a
                href={featured.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-3 w-full rounded-2xl bg-emerald-50/60 hover:bg-emerald-50 border border-emerald-300/75 p-1.5 pl-2 pr-4 transition-all shadow-2xs hover:shadow-md"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex items-center gap-1.5 bg-[#059669] group-hover:bg-[#047857] text-white text-xs sm:text-sm font-bold px-3.5 py-1.5 rounded-xl shrink-0 transition-colors">
                    <span>Live</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-[#0a1938] truncate group-hover:text-[#059669] transition-colors">
                    {featured.liveUrl}
                  </span>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-600 group-hover:text-[#059669] shrink-0 transition-colors" />
              </a>
            </div>
          </div>
        </div>

        {/* ============================================================
            MOBILE APP PROJECTS — side boxes + center 3 screens slider
           ============================================================ */}
        {activeSlide && (
        <div className="mt-20 sm:mt-24 pt-4">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-4 mb-2 w-full">
              <span className="h-px w-10 sm:w-20 bg-[#059669]/40" />
              <h3 className="font-display font-black text-2xl sm:text-3xl text-[#0a1938] tracking-tight">
                {showcase.heading}
              </h3>
              <span className="h-px w-10 sm:w-20 bg-[#059669]/40" />
            </div>
            <p className="text-slate-600 text-xs sm:text-sm font-medium">
              {showcase.subheading}
            </p>
          </div>

          <div
            className="mt-10 grid grid-cols-1 lg:grid-cols-[0.9fr_1.75fr_0.9fr] gap-8 lg:gap-5 items-center"
            onMouseEnter={() => setSliderPaused(true)}
            onMouseLeave={() => setSliderPaused(false)}
          >
            {/* LEFT: Project 1 box */}
            {(() => {
              const card = slides[0] ?? activeSlide;
              const Icon = getAppIcon(card.iconKey) ?? UtensilsCrossed;
              const selected = slideIndex === 0;
              return (
                <button
                  type="button"
                  onClick={() => setSlideIndex(0)}
                  className={`text-left bg-white rounded-2xl border shadow-[0_10px_35px_rgba(10,25,56,0.06)] p-5 sm:p-6 transition-all cursor-pointer ${
                    selected
                      ? 'border-[#059669] ring-2 ring-[#059669]/20 -translate-y-0.5'
                      : 'border-slate-200/80 hover:border-emerald-300/70'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl text-white flex items-center justify-center shadow-sm shrink-0"
                      style={{ backgroundColor: card.iconColor || '#F97316' }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-display font-extrabold text-base text-[#0a1938] leading-tight">{card.title}</h4>
                      <p className="text-xs text-slate-500 font-medium">{card.subtitle}</p>
                    </div>
                  </div>
                  {card.description ? (
                    <p className="mt-3.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed">{card.description}</p>
                  ) : null}
                  {card.techLabels?.length ? (
                    <div className="mt-4 flex flex-wrap items-center gap-1.5">
                      {card.techLabels.map((t) => (
                        <span
                          key={t}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-50 border border-slate-200/80 text-[11px] font-semibold text-[#0a1938]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </button>
              );
            })()}

            {/* CENTER: 3 phones for active project + arrows */}
            <div className="relative flex flex-col items-center justify-center gap-4 py-2 select-none">
              <div className="w-full flex items-center justify-center gap-2 sm:gap-3">
                <button
                  type="button"
                  aria-label="Previous mobile project"
                  onClick={() => setSlideIndex((i) => (i - 1 + slides.length) % slides.length)}
                  className="w-9 h-9 rounded-full bg-white border border-slate-200 shadow-sm hover:border-[#059669] text-slate-600 hover:text-[#059669] flex items-center justify-center shrink-0 transition-colors cursor-pointer z-20"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="relative flex items-center justify-center flex-1">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute w-[280px] sm:w-[380px] h-[280px] sm:h-[380px] rounded-full bg-emerald-100/65 blur-xl"
                  />
                  <div
                    key={activeSlide.id}
                    className="relative z-10 flex items-center justify-center -space-x-3 sm:-space-x-4"
                  >
                    {[
                      {
                        src: activeSlide.screen1,
                        frame: 'w-[132px] sm:w-[156px] lg:w-[168px] h-[270px] sm:h-[318px] lg:h-[340px] rounded-[26px] -rotate-6 translate-y-2 z-10',
                        screen: 'rounded-[21px]',
                        notch: 'w-12 h-2.5',
                      },
                      {
                        src: activeSlide.screen2,
                        frame: 'w-[148px] sm:w-[174px] lg:w-[188px] h-[300px] sm:h-[352px] lg:h-[380px] rounded-[28px] z-20 shadow-[0_25px_55px_rgba(10,25,56,0.28)]',
                        screen: 'rounded-[23px]',
                        notch: 'w-14 h-3',
                      },
                      {
                        src: activeSlide.screen3,
                        frame: 'w-[132px] sm:w-[156px] lg:w-[168px] h-[270px] sm:h-[318px] lg:h-[340px] rounded-[26px] rotate-6 translate-y-2 z-10',
                        screen: 'rounded-[21px]',
                        notch: 'w-12 h-2.5',
                      },
                    ].map((item, idx) => (
                      <div
                        key={`${activeSlide.id}-screen-${idx}`}
                        className={`relative bg-[#1e293b] p-[5px] shadow-2xl border border-slate-600/50 ${item.frame}`}
                      >
                        <div className={`relative w-full h-full overflow-hidden bg-slate-900 ${item.screen}`}>
                          <img
                            src={item.src || isuruFood}
                            alt={`${activeSlide.title} screen ${idx + 1}`}
                            className="absolute inset-0 w-full h-full object-cover object-top"
                          />
                          <div
                            className={`absolute top-1.5 left-1/2 -translate-x-1/2 ${item.notch} bg-slate-900 rounded-full z-20 pointer-events-none`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  aria-label="Next mobile project"
                  onClick={() => setSlideIndex((i) => (i + 1) % slides.length)}
                  className="w-9 h-9 rounded-full bg-white border border-slate-200 shadow-sm hover:border-[#059669] text-slate-600 hover:text-[#059669] flex items-center justify-center shrink-0 transition-colors cursor-pointer z-20"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center justify-center gap-1.5">
                {slides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Show ${s.title}`}
                    onClick={() => setSlideIndex(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === slideIndex ? 'w-5 bg-[#059669]' : 'w-2 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* RIGHT: Project 2 + Project 3 boxes */}
            <div className="space-y-4">
              {[slides[1], slides[2]].filter(Boolean).map((card, i) => {
                const idx = i + 1;
                const Icon = getAppIcon(card.iconKey) ?? Smartphone;
                const selected = slideIndex === idx;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    className={`w-full text-left bg-white rounded-2xl border shadow-[0_10px_35px_rgba(10,25,56,0.06)] p-4 sm:p-5 transition-all cursor-pointer ${
                      selected
                        ? 'border-[#059669] ring-2 ring-[#059669]/20 -translate-y-0.5'
                        : 'border-slate-200/80 hover:border-emerald-300/70'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-xl text-white flex items-center justify-center shadow-sm shrink-0"
                        style={{ backgroundColor: card.iconColor || '#059669' }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-display font-extrabold text-base text-[#0a1938] leading-tight">{card.title}</h4>
                        <p className="text-xs text-slate-500 font-medium">{card.subtitle}</p>
                      </div>
                    </div>
                    {card.description ? (
                      <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">{card.description}</p>
                    ) : null}
                    {card.techLabels?.length ? (
                      <div className="mt-3 flex flex-wrap items-center gap-1.5">
                        {card.techLabels.map((t) => (
                          <span
                            key={t}
                            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-50 border border-slate-200/80 text-[10.5px] font-semibold text-[#0a1938]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        )}
      </div>
    </section>
  );
}

/* Mini project mocks */
function NzApiaryLaptopMockup({ previewImage, liveUrl }: { previewImage: string; liveUrl: string }) {
  return (
    <div className="relative w-full max-w-[580px] sm:max-w-[640px] mx-auto select-none flex items-center justify-center bg-white">
      {/* Wrapper matching the exact laptop frame aspect ratio */}
      <div className="relative w-full aspect-[344/224] drop-shadow-2xl">
        {/* Live Preview Image Layer inside the laptop display cutout */}
        <a
          href={liveUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Open live project preview"
          className="group absolute bg-white overflow-hidden rounded-t-[3px] flex flex-col z-0 shadow-inner"
          style={{
            left: '14%',
            top: '4.8%',
            width: '72%',
            height: '68%',
          }}
        >
          <img
            src={previewImage}
            alt="Project live preview"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </a>

        {/* The Exact Laptop Mockup Image Frame on top */}
        <img
          src={laptopFrame}
          alt="Laptop Mockup"
          className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none z-10"
        />
      </div>
    </div>
  );
}

/* ============================
   EDUCATION
============================ */
function Education() {
  const edu = [
    {
      year: '2024 – 2025',
      title: 'BSc (Hons) in Software Engineering',
      org: 'SLIIT City University | Bedfordshire University - UK',
      badge: 'Second Class Upper Division (2:1)',
      desc: "Completed a Bachelor's degree in Software Engineering with a strong foundation in software development, web and mobile technologies, and AI/ML application development.",
      icon: Award,
    },
    {
      year: '2022 – 2024',
      title: 'Higher Diploma in Computing & Software Engineering',
      org: 'ICBT Campus | Cardiff Metropolitan University (UK)',
      desc: 'Built practical skills in software development, database systems, networking, and full-stack application development.',
      icon: Layers,
    },
    {
      year: '2024',
      title: 'Java Master Programming Course',
      org: 'Evotech Academy',
      badge: 'Grade: A+',
      desc: 'In-depth training in Java programming, OOP, data structures, and real-world application development using industry best practices.',
      icon: Code2,
    },
  ];

  return (
    <section id="education" className="relative py-12 sm:py-14 bg-[#02161e] text-white overflow-hidden">
      {/* Base dark emerald-teal atmospheric gradient matching Hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_24%_45%,rgba(0,229,117,0.14)_0%,rgba(4,41,51,0.72)_42%,rgba(2,18,26,1)_88%)]"
      />

      {/* Subtle diagonal dark geometric planes matching Hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(125deg, transparent 35%, rgba(16, 185, 129, 0.08) 35.5%, rgba(16, 185, 129, 0.02) 55%, transparent 55.5%)',
        }}
      />

      {/* Ambient glowing emerald radial meshes matching Hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-10 left-10 w-[500px] h-[500px] rounded-full bg-emerald-500/10 blur-[150px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-10 right-10 w-[500px] h-[500px] rounded-full bg-[#00f078]/12 blur-[160px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="max-w-xl mx-auto text-center flex flex-col items-center">
          <h2 className="font-display font-black leading-tight mb-2 text-2xl sm:text-3xl md:text-4xl text-white">
            Education &amp; <span className="text-[#00f078]">Journey</span>
          </h2>
          <p className="text-slate-300 leading-relaxed text-xs sm:text-sm md:text-base max-w-md">
            My academic background and professional IT certifications.
          </p>
        </div>

        <div className="relative mt-10 sm:mt-12">
          {/* Timeline line with neon emerald glow matching Hero */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#00f078] via-emerald-400 to-transparent md:-translate-x-px shadow-[0_0_12px_rgba(0,240,120,0.55)]" />

          <div className="space-y-12">
            {edu.map((e, i) => (
              <div key={i} className={`relative grid md:grid-cols-2 gap-8 items-start ${i % 2 === 0 ? '' : 'md:[&>*:first-child]:order-2'}`}>
                {/* Glowing Dot */}
                <div className="absolute left-4 md:left-1/2 top-6 w-4 h-4 -translate-x-1/2 rounded-full bg-[#00f078] border-4 border-[#02161e] z-10 shadow-[0_0_15px_rgba(0,240,120,0.85)]" />

                <div className={`pl-12 md:pl-0 ${i % 2 === 0 ? 'md:text-right md:pr-12' : 'md:pl-12'}`}>
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-[#00f078] tracking-widest uppercase mb-2 font-semibold">
                    <Calendar className="w-3 h-3" />
                    {e.year}
                  </div>
                  <h3 className="font-display font-black text-2xl text-white mb-1">{e.title}</h3>
                  <div className={`flex items-center gap-2 text-emerald-100/85 font-medium mb-3 ${i % 2 === 0 ? 'md:justify-end' : 'md:justify-start'} justify-start`}>
                    <Building2 className="w-4 h-4 text-[#00f078] shrink-0" />
                    <span>{e.org}</span>
                  </div>
                  {e.badge && (
                    <div className={`flex ${i % 2 === 0 ? 'md:justify-end' : 'md:justify-start'} justify-start`}>
                      <span className="inline-block px-3 py-1 rounded-full bg-[#00f078]/15 border border-[#00f078]/35 text-xs font-mono font-bold text-[#00f078]">
                        {e.badge}
                      </span>
                    </div>
                  )}
                </div>

                <div className={`pl-12 ${i % 2 === 0 ? 'md:pl-12' : 'md:pr-12 md:pl-0'}`}>
                  <div className="bg-[#031d24]/80 border border-[#00f078]/30 rounded-2xl p-6 backdrop-blur-md inline-block text-left max-w-lg shadow-[0_12px_35px_rgba(0,0,0,0.45)] hover:border-[#00f078]/60 transition-colors">
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#00f078]/20 to-emerald-500/15 border border-[#00f078]/35 flex items-center justify-center flex-shrink-0 shadow-inner">
                        <span className="font-display font-black text-lg text-[#00f078] leading-none">{i + 1}</span>
                      </div>
                      <p className="text-slate-300 text-sm leading-relaxed">{e.desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================
   CONTACT / HAVE A PROJECT IN MIND
============================ */
function CTA() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !projectType || !message.trim()) return;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setName('');
    setEmail('');
    setProjectType('');
    setMessage('');
  };

  return (
    <section id="contact" className="relative pt-24 sm:pt-28 pb-20 sm:pb-24 overflow-hidden bg-white text-[#0a1938]">
      {/* Layered Flowing Mint-Emerald Wave Transition from Upper Section */}
      <svg
        aria-hidden
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="pointer-events-none absolute top-0 left-0 right-0 w-full h-[260px] sm:h-[300px] select-none"
      >
        <defs>
          <linearGradient id="contactWaveFadeA" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#a7f3d0" stopOpacity="0.6" />
            <stop offset="55%" stopColor="#d1fae5" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="contactWaveFadeB" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#bbf7d0" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#ecfdf5" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Back subtle mint wave */}
        <path
          d="M0,45 C130,30 195,95 310,65 C430,35 540,18 720,62 C880,102 1030,22 1190,68 C1310,102 1385,20 1440,28 L1440,320 L0,320 Z"
          fill="url(#contactWaveFadeB)"
        />

        {/* Primary soft mint-emerald wave wash */}
        <path
          d="M0,28 C110,18 180,82 280,68 C390,52 465,12 630,52 C795,92 940,20 1120,76 C1260,118 1350,45 1440,52 L1440,320 L0,320 Z"
          fill="url(#contactWaveFadeA)"
        />
      </svg>

      {/* Subtle corner mint side glows safely below top edge */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-32 -left-16 w-[300px] h-[200px] rounded-full bg-emerald-200/35 blur-[70px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-32 -right-16 w-[300px] h-[200px] rounded-full bg-emerald-200/35 blur-[70px]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-[44px] leading-tight tracking-tight text-[#0a1938]">
            Have a Project in <span className="text-[#059669]">Mind?</span>
          </h2>
          <p className="mt-1.5 font-display font-extrabold text-lg sm:text-xl text-[#0a1938]">
            Let&apos;s Build Something{' '}
            <span className="relative inline-block">
              Together
              <span
                aria-hidden
                className="block h-[3px] w-full bg-[#00d96f] rounded-full -mt-0.5"
              />
            </span>
          </p>
          <p className="mt-3 text-slate-600 text-xs sm:text-sm md:text-[15px] leading-relaxed max-w-xl mx-auto">
            I&apos;m available for freelance or full-time opportunities. Let&apos;s discuss your idea and turn it into a modern web or mobile app solution.
          </p>
        </div>

        {/* 2-Column Layout: Left Dark Emerald Card + Right Message Form Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* LEFT CARD: Dark Emerald-Teal "Let's connect" */}
          <div className="lg:col-span-5 relative rounded-3xl bg-[#02161e] text-white p-7 sm:p-8 overflow-hidden shadow-[0_24px_55px_rgba(2,22,30,0.28)] flex flex-col justify-between">
            {/* Ambient radial glow matching Hero */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_25%_35%,rgba(0,229,117,0.16)_0%,rgba(4,41,51,0.75)_45%,rgba(2,18,26,1)_90%)]"
            />
            {/* Top-right emerald wave accent */}
            <svg
              aria-hidden
              viewBox="0 0 220 140"
              className="pointer-events-none absolute top-0 right-0 w-44 h-auto opacity-85"
            >
              <defs>
                <linearGradient id="connectTopWave" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00f078" stopOpacity="0.65" />
                  <stop offset="65%" stopColor="#059669" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#02161e" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M55,0 L220,0 L220,125 C175,90 120,95 95,55 C75,25 65,10 55,0 Z" fill="url(#connectTopWave)" />
            </svg>
            {/* Bottom-left subtle emerald wave accent */}
            <svg
              aria-hidden
              viewBox="0 0 220 120"
              className="pointer-events-none absolute bottom-0 left-0 w-44 h-auto opacity-75"
            >
              <path d="M0,25 C35,55 85,75 135,120 L0,120 Z" fill="#00f078" opacity="0.28" />
            </svg>

            <div className="relative z-10">
              {/* Status Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.06] border border-[#00f078]/30 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-[#00f078] shadow-[0_0_8px_#00f078]" />
                <span className="text-[11px] font-medium text-white/90">Available for New Projects</span>
              </div>

              {/* Title */}
              <h3 className="mt-5 font-display font-black text-3xl sm:text-4xl tracking-tight leading-none">
                <span className="text-white">Let&apos;s </span>
                <span className="text-[#00f078]">connect</span>
              </h3>

              {/* Bio */}
              <p className="mt-3 text-xs sm:text-sm text-slate-300/90 leading-relaxed">
                Have a project, collaboration, or opportunity in mind? Feel free to reach out. I&apos;ll get back to you as soon as possible.
              </p>

              {/* Email & Location Rows */}
              <div className="mt-6 space-y-4">
                <a
                  href="mailto:kavishananjula@gmail.com"
                  className="flex items-center gap-3.5 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#00f078]/15 border border-[#00f078]/40 text-[#00f078] flex items-center justify-center shrink-0 group-hover:bg-[#00f078] group-hover:text-[#02161e] transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] text-slate-400 font-medium">Email</div>
                    <div className="text-xs sm:text-sm font-bold text-white truncate group-hover:text-[#00f078] transition-colors">
                      kavishananjula@gmail.com
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#00f078]/15 border border-[#00f078]/40 text-[#00f078] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] text-slate-400 font-medium">Location</div>
                    <div className="text-xs sm:text-sm font-bold text-white">Negombo, Sri Lanka</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Social Link Rows */}
            <div className="relative z-10 mt-6 pt-5 border-t border-white/10 space-y-1.5">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between px-2.5 py-2 rounded-xl hover:bg-white/[0.06] transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-[#059669]/35 border border-[#00f078]/35 text-white flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64c-.95 0-1.66.71-1.66 1.66s.71 1.66 1.66 1.66 1.66-.71 1.66-1.66-.71-1.66-1.66-1.66z" />
                    </svg>
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-white/95 group-hover:text-[#00f078] transition-colors">
                    LinkedIn
                  </span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#00f078] transition-colors" />
              </a>

              <a
                href="https://wa.me/94761234567"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between px-2.5 py-2 rounded-xl hover:bg-white/[0.06] transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-[#059669]/35 border border-[#00f078]/35 text-white flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                      <path d="M12.03 2a9.97 9.97 0 0 0-8.65 14.95L2 22l5.2-1.36A9.97 9.97 0 1 0 12.03 2zm5.82 14.12c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.38-5.16-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.27-.3.6-.38.8-.38h.58c.18 0 .44-.07.68.52.25.6.85 2.08.93 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.31.4-.45.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.65-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.27.1 1.75.83 2.05.98.3.15.5.22.58.35.08.13.08.73-.17 1.41z" />
                    </svg>
                  </span>
                  <div className="flex flex-col leading-tight">
                    <span className="text-xs sm:text-sm font-semibold text-white/95 group-hover:text-[#00f078] transition-colors">
                      WhatsApp
                    </span>
                    <span className="text-[11px] text-slate-300/80 font-mono">+94 76 123 4567</span>
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#00f078] transition-colors" />
              </a>
            </div>
          </div>

          {/* RIGHT CARD: White "Send Me a Message" Form */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200/90 p-7 sm:p-9 shadow-[0_18px_45px_rgba(10,25,56,0.06)] flex flex-col justify-center">
            <h3 className="font-display font-black text-xl sm:text-2xl text-[#0a1938]">
              Send Me a Message
            </h3>
            <div className="w-10 h-[3px] bg-[#059669] rounded-full mt-1.5 mb-6" />

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Row 1: Your Name + Email Address */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-bold text-[#0a1938] mb-1.5">
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/40 pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-[#0a1938] placeholder:text-slate-400 focus:outline-none focus:border-[#059669] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-bold text-[#0a1938] mb-1.5">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/40 pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-[#0a1938] placeholder:text-slate-400 focus:outline-none focus:border-[#059669] focus:bg-white transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Project Type Dropdown */}
              <div>
                <label htmlFor="contact-project-type" className="block text-xs font-bold text-[#0a1938] mb-1.5">
                  Project Type <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Layers className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    id="contact-project-type"
                    required
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/40 pl-10 pr-10 py-2.5 text-xs sm:text-sm text-[#0a1938] focus:outline-none focus:border-[#059669] focus:bg-white transition-colors cursor-pointer"
                  >
                    <option value="">Select a project type</option>
                    <option value="web">Web Development</option>
                    <option value="mobile">Mobile App Development</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Row 3: Your Message */}
              <div>
                <label htmlFor="contact-message" className="block text-xs font-bold text-[#0a1938] mb-1.5">
                  Your Message <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <FileText className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none" />
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your project, requirements, or idea..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/40 pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-[#0a1938] placeholder:text-slate-400 focus:outline-none focus:border-[#059669] focus:bg-white transition-colors resize-y"
                  />
                </div>
              </div>

              {submitted && (
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#059669] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Thank you! Your message has been prepared — Kavishan will get back to you soon.</span>
                </div>
              )}

              {/* Submit Pill Button */}
              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#00d96f] to-[#059669] hover:brightness-105 text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-[0_10px_25px_rgba(5,150,105,0.3)] transition-all hover:scale-[1.01] cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================
   CLIENT REVIEWS SLIDER
============================ */
function ClientReviews() {
  const reviews = [
    {
      name: 'Dilanka Mihiran',
      role: 'Software Engineer, QB Lanka',
      initials: 'DM',
      avatarBg: 'from-[#059669] to-[#047857]',
      quote:
        'Kavishan delivered a high-quality web application on time. His communication was excellent and he was very flexible with our requirements.',
    },
    {
      name: 'Nimasha Fernando',
      role: 'Project Manager, Sunway Holidays',
      initials: 'NF',
      avatarBg: 'from-[#0284c7] to-[#0369a1]',
      quote:
        'A highly skilled and dedicated developer. Kavishan quickly understood our needs and built a reliable, user-friendly system. Highly recommended!',
    },
    {
      name: 'Tharindu Perera',
      role: 'Business Owner, BioEnhance',
      initials: 'TP',
      avatarBg: 'from-[#0a1938] to-[#1e3a8a]',
      quote:
        'Great attention to detail and problem-solving skills. The mobile app he developed for our business works smoothly and has received positive feedback from our users.',
    },
    {
      name: 'Sahan Wijeratne',
      role: 'Director, Sri Lanka Luxurious Holidays',
      initials: 'SW',
      avatarBg: 'from-[#0d9488] to-[#0f766e]',
      quote:
        'Working with Kavishan transformed our online presence. Our custom CMS and booking inquiry flow load quickly, rank well on Google, and increased direct inquiries.',
    },
    {
      name: 'Kasun Jayasinghe',
      role: 'Operations Manager, Grand Ocean Park',
      initials: 'KJ',
      avatarBg: 'from-[#b45309] to-[#92400e]',
      quote:
        'From interactive dining menus to seamless table and event bookings, Kavishan crafted an elegant hospitality platform with an easy-to-manage admin panel.',
    },
    {
      name: 'Liam Henderson',
      role: 'AgriTech Lead, NZ Smart Apiary',
      initials: 'LH',
      avatarBg: 'from-[#15803d] to-[#166534]',
      quote:
        'Exceptional engineering on our GIS Command Center and Hive Digital Twin dashboard. The live telemetry interface and visualizations exceeded every expectation.',
    },
  ];

  const [visibleCount, setVisibleCount] = useState(3);
  const [trackIndex, setTrackIndex] = useState(0);
  const [animateTransition, setAnimateTransition] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth >= 1024) setVisibleCount(3);
      else if (window.innerWidth >= 768) setVisibleCount(2);
      else setVisibleCount(1);
    };
    updateCount();
    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  const extendedReviews = [...reviews, ...reviews.slice(0, visibleCount)];

  useEffect(() => {
    if (!animateTransition) {
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => setAnimateTransition(true));
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }
  }, [animateTransition]);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setAnimateTransition(true);
      setTrackIndex((prev) => (prev >= reviews.length ? reviews.length : prev + 1));
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isPaused, reviews.length]);

  const handleTransitionEnd = () => {
    if (trackIndex >= reviews.length) {
      setAnimateTransition(false);
      setTrackIndex(0);
    }
  };

  const handlePrev = () => {
    if (trackIndex <= 0) {
      setAnimateTransition(false);
      setTrackIndex(reviews.length);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAnimateTransition(true);
          setTrackIndex(reviews.length - 1);
        });
      });
    } else {
      setAnimateTransition(true);
      setTrackIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (trackIndex >= reviews.length) return;
    setAnimateTransition(true);
    setTrackIndex((prev) => prev + 1);
  };

  const activeDot = trackIndex % reviews.length;

  return (
    <section
      id="reviews"
      className="relative py-16 sm:py-24 bg-white overflow-hidden"
    >
      {/* Subtle Bottom Mint-Emerald Decorative Waves matching reference */}
      <svg
        aria-hidden
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 right-0 w-full h-24 sm:h-32 select-none"
      >
        <defs>
          <linearGradient id="reviewsWaveMint" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#a7f3d0" stopOpacity="0.45" />
            <stop offset="35%" stopColor="#d1fae5" stopOpacity="0.18" />
            <stop offset="70%" stopColor="#d1fae5" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#a7f3d0" stopOpacity="0.48" />
          </linearGradient>
        </defs>
        <path
          d="M0,75 C170,15 320,125 560,115 C840,104 1140,152 1440,65 L1440,160 L0,160 Z"
          fill="url(#reviewsWaveMint)"
        />
        <path
          d="M0,110 C220,55 430,142 740,132 C1060,122 1260,82 1440,118 L1440,160 L0,160 Z"
          fill="#d1fae5"
          opacity="0.45"
        />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Centered Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50/75 border border-emerald-200/90 shadow-2xs mb-3.5">
            <Star className="w-3.5 h-3.5 text-[#059669] fill-[#059669]" />
            <span className="text-xs font-bold text-[#059669]">Client Reviews</span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-[42px] tracking-tight leading-tight text-[#0a1938]">
            What Clients Say About{' '}
            <span className="relative inline-block text-[#059669]">
              My Work
              {/* Hand-drawn green curve underline matching reference */}
              <svg
                aria-hidden
                viewBox="0 0 180 14"
                preserveAspectRatio="none"
                className="pointer-events-none absolute left-0 -bottom-1.5 w-full h-3"
              >
                <path
                  d="M2,10 Q90,1 178,7"
                  fill="none"
                  stroke="#059669"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p className="mt-4 text-slate-600 text-xs sm:text-sm md:text-[15px] max-w-xl leading-relaxed">
            Real feedback from clients and collaborators I&apos;ve had the pleasure to work with.
          </p>
        </div>

        {/* Slider Wrapper with Left/Right Arrow Controls */}
        <div className="relative flex items-center gap-2 sm:gap-4">
          {/* Left Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous client review"
            className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-emerald-50 hover:bg-[#059669] border border-emerald-200/80 text-[#059669] hover:text-white shadow-sm flex items-center justify-center shrink-0 transition-all hover:scale-105 cursor-pointer z-20"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Viewport */}
          <div
            className="flex-1 overflow-hidden py-3 -my-3"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div
              onTransitionEnd={handleTransitionEnd}
              className={`flex ${animateTransition ? 'transition-transform duration-700 ease-out' : ''}`}
              style={{
                transform: `translateX(-${(trackIndex * 100) / extendedReviews.length}%)`,
                width: `${(extendedReviews.length / visibleCount) * 100}%`,
              }}
            >
              {extendedReviews.map((rev, idx) => (
                <div
                  key={`${rev.name}-${idx}`}
                  className="px-2.5 sm:px-3"
                  style={{ width: `${100 / extendedReviews.length}%` }}
                >
                  <div className="h-full bg-white rounded-2xl border border-slate-100 shadow-[0_12px_36px_rgba(10,25,56,0.06)] hover:shadow-[0_16px_42px_rgba(5,150,105,0.12)] hover:border-emerald-200/80 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300">
                    {/* Top Row: 5 Stars + Quote Icon */}
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                          {[0, 1, 2, 3, 4].map((s) => (
                            <Star
                              key={s}
                              className="w-4 h-4 fill-[#facc15] text-[#facc15]"
                            />
                          ))}
                        </div>

                        {/* Soft Mint Opening Quote Mark */}
                        <svg
                          aria-hidden
                          viewBox="0 0 36 28"
                          className="w-7 h-6 text-emerald-200/90 shrink-0 -mt-1"
                          fill="currentColor"
                        >
                          <path d="M14.5 2C8.7 4.2 4.5 9.2 4.5 16.5c0 4.9 3.1 8.5 7.4 8.5 3.6 0 6.3-2.6 6.3-6.1 0-3.4-2.5-5.8-5.8-5.8-.9 0-1.7.2-2.4.5.6-3.9 3-6.9 6.7-8.4L14.5 2zm16.5 0c-5.8 2.2-10 7.2-10 14.5 0 4.9 3.1 8.5 7.4 8.5 3.6 0 6.3-2.6 6.3-6.1 0-3.4-2.5-5.8-5.8-5.8-.9 0-1.7.2-2.4.5.6-3.9 3-6.9 6.7-8.4L31 2z" />
                        </svg>
                      </div>

                      <p className="text-slate-600 text-xs sm:text-[13.5px] leading-relaxed">
                        &ldquo;{rev.quote}&rdquo;
                      </p>
                    </div>

                    {/* Client Profile Row */}
                    <div className="flex items-center gap-3.5 mt-6 pt-1">
                      <div
                        className={`w-12 h-12 rounded-full bg-gradient-to-br ${rev.avatarBg} text-white font-display font-extrabold text-sm flex items-center justify-center ring-2 ring-emerald-200 shadow-xs shrink-0`}
                      >
                        {rev.initials}
                      </div>
                      <div className="min-w-0">
                        <div className="font-display font-extrabold text-sm sm:text-[15px] text-[#0a1938] leading-tight truncate">
                          {rev.name}
                        </div>
                        <div className="text-[11px] sm:text-xs text-slate-500 mt-0.5 truncate">
                          {rev.role}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next client review"
            className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#059669] hover:bg-[#047857] text-white shadow-[0_8px_22px_rgba(5,150,105,0.35)] flex items-center justify-center shrink-0 transition-all hover:scale-105 cursor-pointer z-20"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {reviews.map((rev, idx) => {
            const isActive = idx === activeDot;
            return (
              <button
                key={rev.name}
                type="button"
                onClick={() => {
                  setAnimateTransition(true);
                  setTrackIndex(idx);
                }}
                aria-label={`Show review slide ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  isActive
                    ? 'w-2.5 bg-[#059669]'
                    : 'w-2.5 bg-emerald-200/80 hover:bg-emerald-300'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================
   FOOTER
============================ */
function Footer() {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'About', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  const footerServices = [
    { name: 'Web Development', icon: Monitor, href: '#services' },
    { name: 'Mobile App Development', icon: Smartphone, href: '#services' },
    { name: 'WordPress Development', icon: Layers, href: '#services' },
    { name: 'Software Development', icon: Code2, href: '#services' },
  ];

  return (
    <footer className="relative bg-[#02161e] text-white pt-16 pb-9 overflow-hidden">
      {/* Base dark emerald-teal atmospheric gradient matching Hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_24%_45%,rgba(0,229,117,0.16)_0%,rgba(4,41,51,0.72)_42%,rgba(2,18,26,1)_88%)]"
      />

      {/* Top-Right Emerald Green Atmospheric Tint balancing dark right corner */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_88%_14%,rgba(0,240,120,0.18)_0%,rgba(5,150,105,0.08)_36%,transparent_68%)]"
      />

      {/* Animated drifting emerald ambient glow orbs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 left-[12%] w-80 h-80 rounded-full bg-[#00f078]/14 blur-[110px] animate-footer-glow"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 -right-10 w-80 h-72 rounded-full bg-[#00f078]/18 blur-[105px] animate-footer-glow"
        style={{ animationDelay: '2.5s' }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 right-[18%] w-96 h-72 rounded-full bg-[#059669]/22 blur-[120px] animate-float-reverse"
      />

      {/* Animated Floating Emerald Glow Spheres / Bokeh Motes */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          { left: '8%', bottom: '20%', size: 'w-2 h-2', delay: '0s', duration: '8.5s' },
          { left: '15%', bottom: '42%', size: 'w-1.5 h-1.5', delay: '1.8s', duration: '10s' },
          { left: '22%', bottom: '12%', size: 'w-2.5 h-2.5 blur-[0.5px]', delay: '0.7s', duration: '9.5s' },
          { left: '29%', bottom: '30%', size: 'w-1.5 h-1.5', delay: '2.9s', duration: '11s' },
          { left: '36%', bottom: '55%', size: 'w-1 h-1', delay: '4.2s', duration: '10.5s' },
          { left: '43%', bottom: '16%', size: 'w-2 h-2', delay: '1.1s', duration: '9s' },
          { left: '51%', bottom: '38%', size: 'w-1.5 h-1.5', delay: '3.5s', duration: '11.5s' },
          { left: '57%', bottom: '24%', size: 'w-2.5 h-2.5 blur-[0.5px]', delay: '0.4s', duration: '10s' },
          { left: '64%', bottom: '62%', size: 'w-1.5 h-1.5', delay: '2.1s', duration: '9.5s' },
          { left: '70%', bottom: '18%', size: 'w-2 h-2', delay: '4.8s', duration: '11s' },
          { left: '76%', bottom: '46%', size: 'w-1.5 h-1.5', delay: '1.5s', duration: '8.8s' },
          { left: '82%', bottom: '28%', size: 'w-2.5 h-2.5 blur-[0.5px]', delay: '3.1s', duration: '10.2s' },
          { left: '87%', bottom: '58%', size: 'w-2 h-2', delay: '0.9s', duration: '9.2s' },
          { left: '92%', bottom: '34%', size: 'w-1.5 h-1.5', delay: '2.6s', duration: '11.8s' },
          { left: '95%', bottom: '68%', size: 'w-1.5 h-1.5', delay: '5.1s', duration: '9.6s' },
        ].map((mote, i) => (
          <span
            key={i}
            className={`absolute rounded-full bg-[#00f078]/65 shadow-[0_0_10px_rgba(0,240,120,0.85)] animate-footer-mote ${mote.size}`}
            style={{
              left: mote.left,
              bottom: mote.bottom,
              animationDelay: mote.delay,
              animationDuration: mote.duration,
            }}
          />
        ))}
      </div>

      {/* Subtle diagonal dark geometric planes matching Hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(125deg, transparent 35%, rgba(16, 185, 129, 0.08) 35.5%, rgba(16, 185, 129, 0.02) 55%, transparent 55.5%)',
        }}
      />

      {/* Top-Left Glowing Emerald Wave Ribbon */}
      <svg
        aria-hidden
        viewBox="0 0 360 150"
        className="pointer-events-none absolute top-0 left-0 w-56 sm:w-80 h-auto select-none animate-footer-wave-tl"
      >
        <defs>
          <linearGradient id="footerTopWave" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00f078" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#059669" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#02161e" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0,0 L260,0 C205,40 135,30 85,78 C45,115 20,135 0,145 Z" fill="url(#footerTopWave)" />
        <path d="M0,0 L195,0 C145,48 90,28 50,62 C25,84 10,100 0,110 Z" fill="#00f078" opacity="0.25" />
      </svg>

      {/* Bottom-Right Glowing Emerald Wave Ribbon */}
      <svg
        aria-hidden
        viewBox="0 0 480 160"
        className="pointer-events-none absolute bottom-0 right-0 w-64 sm:w-[440px] h-auto select-none animate-footer-wave-br"
      >
        <defs>
          <linearGradient id="footerBottomWave" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#059669" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#00f078" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#047857" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <path
          d="M40,160 C110,135 160,90 235,96 C305,102 365,145 480,75 L480,160 Z"
          fill="url(#footerBottomWave)"
        />
        <path
          d="M110,160 C180,140 220,78 295,88 C365,98 415,130 480,55 L480,160 Z"
          fill="url(#footerBottomWave)"
          opacity="0.7"
        />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
          {/* Column 1: Brand + Desc + Social Circles */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-2.5 mb-5 group">
              <BrandMonogram sizeClass="w-11 h-11" />
              <div className="flex flex-col leading-none">
                <span className="font-display font-bold text-xl text-white">Kavishan Anjula</span>
                <span className="text-[9.5px] tracking-[0.16em] text-[#00f078] font-mono font-semibold mt-0.5 uppercase">
                  MOBILE &amp; WEB DEVELOPER
                </span>
              </div>
            </a>

            <p className="text-slate-300/90 text-sm max-w-xs leading-relaxed mb-6">
              Building modern web and mobile solutions that turn ideas into real-world experiences.
            </p>

            {/* 4 Outlined Circular Social Links */}
            <div className="flex items-center gap-3">
              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full border border-[#00f078]/35 bg-[#031d24]/70 hover:bg-[#00f078] text-white hover:text-[#02161e] flex items-center justify-center transition-all hover:scale-110"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64c-.95 0-1.66.71-1.66 1.66s.71 1.66 1.66 1.66 1.66-.71 1.66-1.66-.71-1.66-1.66-1.66z" />
                </svg>
              </a>

              {/* GitHub */}
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-full border border-[#00f078]/35 bg-[#031d24]/70 hover:bg-[#00f078] text-white hover:text-[#02161e] flex items-center justify-center transition-all hover:scale-110"
              >
                <GitHubSmallIcon />
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full border border-[#00f078]/35 bg-[#031d24]/70 hover:bg-[#00f078] text-white hover:text-[#02161e] flex items-center justify-center transition-all hover:scale-110"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45a2.75 2.75 0 0 0-1.94 1.94A28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81zM10 15.1v-6.2l5.2 3.1-5.2 3.1z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-[#00f078]/35 bg-[#031d24]/70 hover:bg-[#00f078] text-white hover:text-[#02161e] flex items-center justify-center transition-all hover:scale-110"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h5 className="font-display font-bold text-white text-base sm:text-lg">Quick Links</h5>
            <div className="w-8 h-[2px] bg-[#00f078] rounded-full mt-2 mb-5" />
            <ul className="space-y-2.5 text-sm text-slate-300">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-2 hover:text-[#00f078] transition-colors group"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#00f078] group-hover:translate-x-0.5 transition-transform" />
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: My Services */}
          <div className="lg:col-span-3">
            <h5 className="font-display font-bold text-white text-base sm:text-lg">My Services</h5>
            <div className="w-8 h-[2px] bg-[#00f078] rounded-full mt-2 mb-5" />
            <ul className="space-y-3 text-sm text-slate-300">
              {footerServices.map((srv) => {
                const Icon = srv.icon;
                return (
                  <li key={srv.name}>
                    <a
                      href={srv.href}
                      className="inline-flex items-center gap-2.5 hover:text-[#00f078] transition-colors"
                    >
                      <Icon className="w-4 h-4 text-[#00f078] shrink-0" />
                      <span>{srv.name}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 4: Get in Touch */}
          <div className="lg:col-span-3">
            <h5 className="font-display font-bold text-white text-base sm:text-lg">Get in Touch</h5>
            <div className="w-8 h-[2px] bg-[#00f078] rounded-full mt-2 mb-5" />
            <ul className="space-y-3 text-sm text-slate-300 mb-6">
              <li>
                <a
                  href="mailto:kavishananjula@gmail.com"
                  className="inline-flex items-center gap-2.5 hover:text-[#00f078] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#00f078] shrink-0" />
                  <span>kavishananjula@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+94761234567"
                  className="inline-flex items-center gap-2.5 hover:text-[#00f078] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#00f078] shrink-0" />
                  <span>+94 76 123 4567</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#00f078] shrink-0" />
                <span>Negombo, Sri Lanka</span>
              </li>
            </ul>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#00f078] hover:bg-[#22ff91] text-[#021d15] font-bold text-xs sm:text-sm px-6 py-3 rounded-full shadow-[0_0_24px_rgba(0,240,120,0.4)] transition-all hover:scale-105"
            >
              <Send className="w-4 h-4 fill-[#021d15]" />
              <span>Let's Work Together</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="pt-7 border-t border-[#00f078]/20">
          <p className="text-xs sm:text-sm text-slate-300/80">
            Designed and Developed by <span className="text-white font-semibold">Kavishan Anjula</span> · All rights reserved © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}

function useScrollRestoration() {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const saved = sessionStorage.getItem('scrollY');
    if (saved) {
      const y = parseInt(saved, 10);
      const restore = () => window.scrollTo(0, y);
      restore();
      // Images/fonts can still be loading and growing the page height after mount,
      // so retry briefly until layout settles at the saved position.
      const timers = [50, 150, 300, 600, 1000].map((delay) => window.setTimeout(restore, delay));
      return () => timers.forEach((t) => window.clearTimeout(t));
    }
  }, []);

  useEffect(() => {
    const saveScroll = () => sessionStorage.setItem('scrollY', String(window.scrollY));
    window.addEventListener('scroll', saveScroll, { passive: true });
    window.addEventListener('beforeunload', saveScroll);
    return () => {
      window.removeEventListener('scroll', saveScroll);
      window.removeEventListener('beforeunload', saveScroll);
    };
  }, []);
}

export default function App() {
  useScrollRestoration();

  if (
    typeof window !== 'undefined' &&
    (window.location.hash === '#admin' || window.location.pathname.replace(/\/+$/, '') === '/admin')
  ) {
    return <AdminPanel />;
  }

  return (
    <div className="relative min-h-screen bg-white text-[#0a1938] antialiased">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Education />
        <Services />
        <CTA />
        <ClientReviews />
      </main>
      <Footer />
    </div>
  );
}
