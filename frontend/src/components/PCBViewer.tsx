'use client';

import React, { useRef, useEffect, useState } from 'react';
import { COMPONENTS } from '@/lib/constants';
import { useTheme } from 'next-themes';

interface Point {
    x: number;
    y: number;
}

export default function PCBViewer() {
    const { theme } = useTheme();
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [zoom, setZoom] = useState(1);
    const [offset, setOffset] = useState<Point>({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const [lastMousePos, setLastMousePos] = useState<Point>({ x: 0, y: 0 });
    const [hoveredComp, setHoveredComp] = useState<string | null>(null);
    const [mouseCoords, setMouseCoords] = useState<Point>({ x: 0, y: 0 });
    const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });

    useEffect(() => {
        const updateSize = () => {
            const canvas = canvasRef.current;
            if (canvas && canvas.parentElement) {
                const { clientWidth, clientHeight } = canvas.parentElement;
                canvas.width = clientWidth;
                canvas.height = clientHeight;
                setCanvasSize({ width: clientWidth, height: clientHeight });
            }
        };

        window.addEventListener('resize', updateSize);
        updateSize();
        return () => window.removeEventListener('resize', updateSize);
    }, []);

    const draw = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const isDark = theme === 'dark' || (theme === 'system' && typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches);

        // Reset transform to clear the whole canvas
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Base Background
        ctx.fillStyle = isDark ? '#020617' : '#f8fafc';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.save();
        ctx.translate(offset.x, offset.y);
        ctx.scale(zoom, zoom);

        // Major & Minor Grid
        const minorGrid = 25;
        const majorGrid = 100;

        ctx.strokeStyle = isDark ? 'rgba(30, 41, 59, 0.2)' : 'rgba(203, 213, 225, 0.3)';
        ctx.lineWidth = 0.5 / zoom;
        for (let x = -2000; x < 2000; x += minorGrid) {
            ctx.beginPath(); ctx.moveTo(x, -2000); ctx.lineTo(x, 2000); ctx.stroke();
        }
        for (let y = -2000; y < 2000; y += minorGrid) {
            ctx.beginPath(); ctx.moveTo(-2000, y); ctx.lineTo(2000, y); ctx.stroke();
        }

        ctx.strokeStyle = isDark ? 'rgba(30, 41, 59, 0.6)' : 'rgba(203, 213, 225, 0.8)';
        ctx.lineWidth = 1 / zoom;
        for (let x = -2000; x < 2000; x += majorGrid) {
            ctx.beginPath(); ctx.moveTo(x, -2000); ctx.lineTo(x, 2000); ctx.stroke();
        }
        for (let y = -2000; y < 2000; y += majorGrid) {
            ctx.beginPath(); ctx.moveTo(-2000, y); ctx.lineTo(2000, y); ctx.stroke();
        }

        // Board Base
        ctx.strokeStyle = isDark ? '#1e293b' : '#e2e8f0';
        ctx.lineWidth = 8 / zoom;
        ctx.strokeRect(-50, -50, 1200, 1500);
        ctx.fillStyle = isDark ? '#0f172a' : '#f1f5f9';
        ctx.fillRect(-50, -50, 1200, 1500);

        // PCB Traces
        ctx.shadowBlur = isDark ? 15 : 0;
        ctx.shadowColor = '#10b981';
        ctx.strokeStyle = isDark ? '#34d399' : '#059669';
        ctx.lineWidth = 4 / zoom;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(100, 100); ctx.lineTo(300, 100); ctx.lineTo(300, 400); ctx.lineTo(600, 400); ctx.lineTo(600, 800);
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Components
        COMPONENTS.forEach((comp, idx) => {
            const x = 100 + (idx % 2) * 300;
            const y = 100 + Math.floor(idx / 2) * 300;
            const width = 120;
            const height = 120;

            if (isDark) {
                ctx.shadowBlur = 15;
                ctx.shadowColor = hoveredComp === comp.id ? comp.color : 'rgba(0,0,0,0.5)';
            }

            ctx.fillStyle = hoveredComp === comp.id ? comp.color : (isDark ? '#1e293b' : '#e2e8f0');
            ctx.fillRect(x, y, width, height);

            ctx.strokeStyle = hoveredComp === comp.id ? '#fff' : (isDark ? '#334155' : '#cbd5e1');
            ctx.lineWidth = 2 / zoom;
            ctx.strokeRect(x, y, width, height);

            ctx.shadowBlur = 0;

            ctx.fillStyle = hoveredComp === comp.id ? '#fff' : (isDark ? '#94a3b8' : '#475569');
            ctx.font = `bold ${12 / zoom}px Inter`;
            ctx.fillText(comp.id, x + 10, y + 25);

            ctx.font = `${10 / zoom}px Inter`;
            ctx.fillStyle = isDark ? '#64748b' : '#94a3b8';
            ctx.fillText(comp.name.substring(0, 15), x + 10, y + height - 15);
        });

        ctx.restore();
    };

    useEffect(() => {
        draw();
    }, [zoom, offset, hoveredComp, theme, canvasSize]);

    const handleMouseDown = (e: React.MouseEvent) => {
        setIsDragging(true);
        setLastMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const mouseX = (e.clientX - rect.left - offset.x) / zoom;
        const mouseY = (e.clientY - rect.top - offset.y) / zoom;

        setMouseCoords({ x: Math.round(mouseX), y: Math.round(mouseY) });

        if (isDragging) {
            const dx = e.clientX - lastMousePos.x;
            const dy = e.clientY - lastMousePos.y;
            setOffset(prev => ({ x: prev.x + dx, y: prev.y + dy }));
            setLastMousePos({ x: e.clientX, y: e.clientY });
        }

        // Set hovered component
        let found: string | null = null;
        COMPONENTS.forEach((comp, idx) => {
            const x = 100 + (idx % 2) * 300;
            const y = 100 + Math.floor(idx / 2) * 300;
            if (mouseX >= x && mouseX <= x + 120 && mouseY >= y && mouseY <= y + 120) {
                found = comp.id;
            }
        });
        setHoveredComp(found);
    };

    const handleMouseUp = () => setIsDragging(false);

    const handleWheel = (e: React.WheelEvent) => {
        e.preventDefault();
        const scaleFactor = 1 - e.deltaY * 0.001;
        setZoom(prev => Math.min(Math.max(prev * scaleFactor, 0.1), 10));
    };

    return (
        <div className="relative w-full h-full bg-background overflow-hidden cursor-crosshair">
            {/* Overlay Info */}
            <div className="absolute top-4 left-4 z-[70] flex flex-col gap-2">
                <div className="bg-card/80 backdrop-blur-md p-3 rounded-lg border border-border shadow-2xl">
                    <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.2em]">
                        <div className="text-muted-foreground">SCALE: <span className="text-emerald-500">{zoom.toFixed(2)}X</span></div>
                        <div className="text-muted-foreground">COORD: <span className="text-emerald-500">X:{mouseCoords.x} Y:{mouseCoords.y}</span></div>
                    </div>
                </div>
                {hoveredComp && (
                    <div className="bg-emerald-600 p-4 rounded-xl shadow-2xl animate-in fade-in slide-in-from-left-4 duration-300">
                        <h3 className="text-white font-black text-sm tracking-widest">{hoveredComp}</h3>
                        <p className="text-emerald-100 text-[10px] font-bold uppercase tracking-tighter">
                            {COMPONENTS.find(c => c.id === hoveredComp)?.name}
                        </p>
                    </div>
                )}
            </div>

            <canvas
                ref={canvasRef}
                className="w-full h-full"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onWheel={handleWheel}
            />

            <div className="absolute bottom-4 right-4 text-[9px] text-muted-foreground font-black uppercase tracking-[0.4em] z-[70]">
                FIXLAB.PRO_VIEWER_ENGINE_V1.0
            </div>
        </div>
    );
}
