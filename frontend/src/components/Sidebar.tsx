'use client';

import React from 'react';
import { useTheme } from 'next-themes';
import {
    Home,
    User,
    Settings,
    Monitor,
    Moon,
    Sun,
    Cpu,
    Gamepad2,
    Layout,
    LogOut
} from 'lucide-react';
import { Button } from './ui/button';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"

export default function Sidebar({ onHome }: { onHome: () => void }) {
    const { theme, setTheme } = useTheme();

    return (
        <aside className="fixed left-0 top-0 h-screen w-14 flex flex-col items-center py-4 bg-slate-950/80 backdrop-blur-xl border-r border-white/5 z-[100]">
            {/* App Logo */}
            <div
                className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center mb-10 shadow-lg shadow-emerald-500/20 cursor-pointer hover:scale-105 transition-transform"
                onClick={onHome}
            >
                <Cpu className="text-white h-6 w-6" />
            </div>

            {/* Main Nav */}
            <nav className="flex-1 flex flex-col gap-6">
                <SidebarIcon icon={<Home />} label="Home" onClick={onHome} active />
                <SidebarIcon icon={<Layout />} label="Dashboard" />
                <SidebarIcon icon={<Gamepad2 />} label="Tools" />
            </nav>

            {/* Bottom Actions */}
            <div className="flex flex-col gap-6 mb-4">
                {/* User / Login */}
                <Dialog>
                    <DialogTrigger asChild>
                        <SidebarIcon icon={<User />} label="Account" />
                    </DialogTrigger>
                    <DialogContent className="bg-slate-900 border-slate-800 text-white">
                        <DialogHeader>
                            <DialogTitle className="text-2xl font-black italic">USER_PORTAL</DialogTitle>
                        </DialogHeader>
                        <div className="py-6 space-y-4">
                            <Button className="w-full bg-white text-black hover:bg-slate-200 font-bold">Sign In with Google</Button>
                            <p className="text-xs text-slate-500 text-center">Approved email IDs only</p>
                        </div>
                    </DialogContent>
                </Dialog>

                {/* Settings / Theme Toggle */}
                <Dialog>
                    <DialogTrigger asChild>
                        <SidebarIcon icon={<Settings />} label="Settings" />
                    </DialogTrigger>
                    <DialogContent className="bg-slate-900 border-slate-800 text-white">
                        <DialogHeader>
                            <DialogTitle className="text-xl font-bold">Settings</DialogTitle>
                        </DialogHeader>
                        <div className="py-6 space-y-6">
                            <div className="space-y-3">
                                <h4 className="text-xs font-black uppercase tracking-widest text-emerald-500">Appearance (Theme)</h4>
                                <div className="grid grid-cols-3 gap-2">
                                    <ThemeButton
                                        active={theme === 'light'}
                                        onClick={() => setTheme('light')}
                                        icon={<Sun className="h-4 w-4" />}
                                        label="Light"
                                    />
                                    <ThemeButton
                                        active={theme === 'dark'}
                                        onClick={() => setTheme('dark')}
                                        icon={<Moon className="h-4 w-4" />}
                                        label="Dark"
                                    />
                                    <ThemeButton
                                        active={theme === 'system'}
                                        onClick={() => setTheme('system')}
                                        icon={<Monitor className="h-4 w-4" />}
                                        label="System"
                                    />
                                </div>
                            </div>
                            <div className="pt-4 border-t border-slate-800">
                                <Button variant="ghost" className="w-full justify-start text-red-500 hover:text-red-400 hover:bg-red-500/10">
                                    <LogOut className="h-4 w-4 mr-2" />
                                    Sign Out
                                </Button>
                            </div>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>
        </aside>
    );
}

function SidebarIcon({ icon, label, onClick, active }: { icon: React.ReactNode, label: string, onClick?: () => void, active?: boolean }) {
    return (
        <div
            onClick={onClick}
            className={`group relative p-3 rounded-lg cursor-pointer transition-all duration-300 ${active ? 'bg-emerald-500/10 text-emerald-500' : 'text-slate-500 hover:bg-white/5 hover:text-slate-300'
                }`}
        >
            <div className="w-5 h-5 flex items-center justify-center">
                {icon}
            </div>

            {/* Tooltip (Microsoft Style) */}
            <div className="absolute left-14 top-1/2 -translate-y-1/2 px-2 py-1 bg-slate-800 text-[10px] font-bold text-white rounded opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all pointer-events-none whitespace-nowrap shadow-xl border border-white/5">
                {label}
            </div>

            {/* Active Indicator */}
            {active && (
                <div className="absolute left-[-12px] top-1/2 -translate-y-1/2 w-1 h-5 bg-emerald-500 rounded-r-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
            )}
        </div>
    );
}

function ThemeButton({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all ${active
                ? 'bg-emerald-600 border-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                : 'bg-slate-950 border-slate-800 text-slate-500 hover:border-slate-700 hover:text-slate-300'
                }`}
        >
            {icon}
            <span className="text-[10px] font-bold uppercase tracking-tighter">{label}</span>
        </button>
    );
}
