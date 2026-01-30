'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Download, Cpu, ShieldCheck, Zap, Laptop, ArrowRight, Apple } from 'lucide-react';

export default function LandingPage() {
  const router = useRouter();
  const [isElectron, setIsElectron] = useState(false);

  useEffect(() => {
    // Check if running in Electron
    if (typeof window !== 'undefined' && (window as any).electronAPI) {
      setIsElectron(true);
      router.replace('/explorer');
    }
  }, [router]);

  if (isElectron) {
    return (
      <div className="min-h-screen bg-[#000b02] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center mx-auto animate-pulse">
            <Cpu className="text-white h-6 w-6" />
          </div>
          <p className="text-emerald-500 font-black tracking-widest text-[10px] uppercase">Initializing Desktop Engine...</p>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-[#000b02] text-white selection:bg-emerald-500/30 overflow-x-hidden">
      {/* Background Glows */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-emerald-900/10 blur-[120px] pointer-events-none -z-10" />
      <div className="fixed bottom-0 right-0 w-[400px] h-[400px] bg-emerald-600/5 blur-[100px] pointer-events-none -z-10" />

      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md border-b border-white/5 bg-black/20">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Cpu className="text-white h-6 w-6" />
            </div>
            <h1 className="text-2xl font-black tracking-tighter">FIX<span className="text-emerald-500">LAB</span></h1>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
            <Link href="#features" className="hover:text-emerald-500 transition-colors">Features</Link>
            <Link href="#preview" className="hover:text-emerald-500 transition-colors">App Preview</Link>
            <Link href="/explorer" className="hover:text-emerald-500 transition-colors">Web Explorer</Link>
          </div>
          <Link
            href="/explorer"
            className="bg-white/5 hover:bg-white/10 px-5 py-2.5 rounded-full text-sm font-bold border border-white/10 transition-all backdrop-blur-sm"
          >
            Try Online
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-700">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-500 text-[10px] font-black uppercase tracking-widest">
              <Zap className="h-3 w-3 fill-current" />
              Ready for Windows 10/11
            </div>
            <h2 className="text-6xl md:text-7xl font-black tracking-tighter leading-[0.9]">
              MASTER THE <br />
              <span className="text-emerald-500 italic">INTERNAL</span> ART <br />
              OF REPAIR.
            </h2>
            <p className="text-xl text-slate-400 max-w-lg leading-relaxed">
              FixLab is the world's most advanced learning platform for mobile technicians.
              Interactive PCB boardviews, signal path tracing, and professional schematics
              in one powerful desktop experience.
            </p>
            <div className="flex flex-col gap-4 pt-4 max-w-sm">
              <div className="flex gap-4">
                <a
                  href="/fixlab-setup.exe"
                  download
                  className="flex-1 group relative flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-500 px-8 py-4 rounded-2xl text-lg font-black transition-all shadow-2xl shadow-emerald-500/20 active:scale-95 text-white no-underline"
                >
                  <Download className="h-5 w-5" />
                  WIN
                </a>
                <a
                  href="/fixlab-setup-mac.dmg"
                  download
                  className="flex-1 flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 px-8 py-4 rounded-2xl text-lg font-black border border-white/10 transition-all backdrop-blur-sm active:scale-95 text-white no-underline"
                >
                  <Apple className="h-5 w-5 text-emerald-500" />
                  MAC
                </a>
              </div>
              <Link
                href="/explorer"
                className="flex items-center justify-center gap-2 bg-emerald-500/5 hover:bg-emerald-500/10 px-8 py-3 rounded-2xl text-sm font-black border border-emerald-500/10 transition-all active:scale-95 text-emerald-500 no-underline"
              >
                CONTINUE TO WEB EXPLORER
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="flex items-center gap-6 text-slate-500 text-xs font-bold pt-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-500/50" />
                SECURE INSTALLER
              </div>
              <div className="flex items-center gap-2">
                <Laptop className="h-4 w-4 text-emerald-500/50" />
                OFFLINE MODE READY
              </div>
            </div>
          </div>

          <div className="relative animate-in fade-in zoom-in-95 duration-1000">
            <div className="absolute -inset-4 bg-emerald-500/20 blur-3xl rounded-full opacity-20" />
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl skew-y-3 hover:skew-y-0 transition-transform duration-700">
              <img
                src="/landing-hero.png"
                alt="FixLab Hardware Interface"
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#000b02]/60 via-transparent to-transparent" />

              {/* Floating Card UI mockup */}
              <div className="absolute bottom-8 left-8 right-8 p-6 bg-black/60 backdrop-blur-2xl rounded-2xl border border-white/10 transform translate-z-10 shadow-3xl">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] uppercase font-black tracking-widest text-slate-400">SYSTEM READY</span>
                </div>
                <div className="text-xl font-black italic tracking-tight">QUANTUM X INTERFACE</div>
                <div className="text-[10px] text-slate-500 mt-1 uppercase font-bold tracking-widest">LIVE SIGNAL TRACING ENABLED</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section id="features" className="py-32 px-6 border-t border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto text-center space-y-4 mb-20">
          <h3 className="text-emerald-500 text-[10px] font-black uppercase tracking-[0.4em]">Advanced Capabilities</h3>
          <h4 className="text-4xl md:text-5xl font-black tracking-tighter italic">BUILT FOR PROFESSIONALS</h4>
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <Laptop className="h-6 w-6" />,
              title: "PCB BOARDVIEW",
              desc: "In-depth interactive 3D boardviews of the latest flagship models. Locate every resistor and capacitor with precision."
            },
            {
              icon: <Zap className="h-6 w-6" />,
              title: "SIGNAL TRACER",
              desc: "Visualize power rails and data signals directly on the board. Identify shorts and broken paths in seconds."
            },
            {
              icon: <ShieldCheck className="h-6 w-6" />,
              title: "CLOUD SYNC",
              desc: "Your repair history, custom notes, and favorite schematics are always synced across your desktop and mobile devices."
            }
          ].map((f, i) => (
            <div key={i} className="group p-8 bg-white/5 rounded-3xl border border-white/5 hover:border-emerald-500/30 transition-all hover:-translate-y-2">
              <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-500 mb-6 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                {f.icon}
              </div>
              <h5 className="text-xl font-black italic mb-3">{f.title}</h5>
              <p className="text-slate-400 leading-relaxed text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5 text-center space-y-8">
        <div className="flex items-center justify-center gap-3 grayscale opacity-50">
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
            <Cpu className="text-white h-5 w-5" />
          </div>
          <h1 className="text-xl font-black tracking-tighter">FIX<span className="text-emerald-500">LAB</span></h1>
        </div>
        <div className="flex justify-center gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
          <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
          <Link href="#" className="hover:text-white transition-colors">Terms</Link>
          <Link href="#" className="hover:text-white transition-colors">Support</Link>
          <Link href="#" className="hover:text-white transition-colors">Twitter</Link>
        </div>
        <p className="text-xs text-slate-600 font-medium italic underline decoration-slate-800 underline-offset-4">
          © 2026 Developed by Dynamic Phillic. Professional Hardware Learning Ecosystem.
        </p>
      </footer>
    </div>
  );
}
