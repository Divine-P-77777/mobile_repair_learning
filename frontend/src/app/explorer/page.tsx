'use client';

import React, { useState } from 'react';
import DeviceCatalog from '@/components/DeviceCatalog';
import PCBViewer from '@/components/PCBViewer';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ChevronLeft, Layout, FileText, Cpu, Search } from 'lucide-react';
import Sidebar from '@/components/Sidebar';

export default function Home() {
  const [selectedModelId, setSelectedModelId] = useState<number | null>(null);

  return (
    <div className="flex bg-background min-h-screen text-foreground transition-colors duration-300 overflow-hidden">
      <Sidebar onHome={() => setSelectedModelId(null)} />

      <main className={`flex-1 min-h-screen font-sans selection:bg-emerald-500/30 ml-14 transition-all duration-500 relative ${selectedModelId ? 'p-0' : 'p-6 md:p-12 overflow-y-auto'}`}>
        {/* Header - Hidden in Viewer Mode */}
        {!selectedModelId && (
          <header className="max-w-7xl mx-auto mb-12 flex justify-between items-center animate-in fade-in duration-500">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <Cpu className="text-white h-6 w-6" />
              </div>
              <div>
                <h1 className="text-2xl font-black tracking-tighter">FIX<span className="text-emerald-500">LAB</span></h1>
                <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-[0.2em]">Mobile Repair Learning</p>
              </div>
            </div>

            <div className="flex gap-4">
              <Button variant="ghost" className="text-muted-foreground hover:text-emerald-500 transition-colors">Documentation</Button>
              <Button className="bg-emerald-600 hover:bg-emerald-500 text-white border-0 shadow-lg shadow-emerald-500/20 transition-all">Admin Portal</Button>
            </div>
          </header>
        )}

        <div className={selectedModelId ? 'h-screen flex flex-col overflow-hidden' : 'max-w-7xl mx-auto'}>
          {!selectedModelId ? (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="text-center space-y-2 mb-12">
                <h2 className="text-4xl md:text-5xl font-black tracking-tight italic">
                  EXPLORE <span className="text-emerald-500 underline decoration-emerald-500/30 underline-offset-8">HARDWARE</span>
                </h2>
                <p className="text-muted-foreground max-w-lg mx-auto text-sm">
                  Select a device model below to begin exploring its PCB layout, signal paths, and detailed schematics.
                </p>
              </div>
              <DeviceCatalog onSelect={setSelectedModelId} />
            </div>
          ) : (
            <Tabs defaultValue="boardview" className="flex-1 flex flex-col overflow-hidden relative">
              {/* Control Bar */}
              <div className="flex items-center justify-between p-4 border-b border-border bg-card/80 backdrop-blur-md transition-colors z-[60]">
                <div className="flex items-center gap-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedModelId(null)}
                    className="border-border bg-background hover:bg-accent text-foreground h-8"
                  >
                    <ChevronLeft className="h-4 w-4 mr-2" />
                    Catalog
                  </Button>
                  <div className="h-4 w-[1px] bg-border" />
                  <h3 className="text-sm font-bold text-foreground uppercase tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                    MODEL_REF: {selectedModelId}
                  </h3>
                </div>

                <TabsList className="bg-background border border-border p-0.5 h-9">
                  <TabsTrigger value="boardview" className="text-xs data-[state=active]:bg-emerald-600 data-[state=active]:text-white h-7">
                    <Layout className="h-3 w-3 mr-2" />
                    BoardView
                  </TabsTrigger>
                  <TabsTrigger value="schematic" className="text-xs data-[state=active]:bg-emerald-600 data-[state=active]:text-white h-7">
                    <FileText className="h-3 w-3 mr-2" />
                    Schematic
                  </TabsTrigger>
                  <TabsTrigger value="components" className="text-xs data-[state=active]:bg-emerald-600 data-[state=active]:text-white h-7">
                    <Cpu className="h-3 w-3 mr-2" />
                    Net Lines
                  </TabsTrigger>
                </TabsList>
              </div>

              <div className="flex-1 relative bg-background overflow-hidden">
                <TabsContent value="boardview" className="absolute inset-0 m-0 p-0 outline-none data-[state=active]:block">
                  <PCBViewer />
                </TabsContent>

                <TabsContent value="schematic" className="absolute inset-0 m-0 p-8 overflow-auto scrollbar-hide bg-background data-[state=active]:block [scrollbar-width:none]">
                  <div className="max-w-5xl mx-auto min-h-full flex items-center justify-center bg-card rounded-3xl border border-border group hover:border-emerald-500/50 transition-all shadow-inner relative overflow-hidden py-12">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-emerald-500/5 to-transparent pointer-events-none" />
                    <div className="text-center space-y-6 z-10 p-12 bg-card/40 backdrop-blur-xl rounded-2xl border border-border shadow-2xl mx-4">
                      <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20">
                        <FileText className="h-10 w-10 text-emerald-500" />
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-2xl font-black tracking-tight">SCHEMATIC PORTAL</h4>
                        <p className="text-muted-foreground text-sm max-w-sm mx-auto leading-relaxed">
                          High-fidelity signal path diagrams and vector circuit maps will be rendered in this high-contrast viewing chamber.
                        </p>
                      </div>
                      <div className="flex gap-3 justify-center">
                        <Button className="bg-emerald-600 hover:bg-emerald-500 text-white px-8">Open Vector Engine</Button>
                        <Button variant="outline" className="border-border text-muted-foreground">Offline Cache</Button>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="components" className="absolute inset-0 m-0 p-6 overflow-auto scrollbar-hide bg-background data-[state=active]:block [scrollbar-width:none]">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-full max-w-[1600px] mx-auto">
                    <div className="md:col-span-1 space-y-4">
                      <div className="bg-card p-6 rounded-2xl border border-border shadow-2xl backdrop-blur-sm">
                        <h3 className="text-xs font-black text-emerald-500 mb-6 flex items-center gap-2 uppercase tracking-[0.2em]">
                          <Search className="h-3 w-3" />
                          SIGNAL_PATH_QUERY
                        </h3>
                        <div className="space-y-4">
                          <input
                            type="text"
                            placeholder="Search Net (e.g. PP_VCC)..."
                            className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500/50 outline-none transition-all placeholder:text-muted-foreground/50"
                          />
                          <div className="pt-4 border-t border-border space-y-2">
                            <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest px-2">Recent Searches</p>
                            {['UFS_DATA', 'WLAN_POW', 'SIM_1_DET'].map(net => (
                              <div key={net} className="px-3 py-2 rounded-lg bg-background text-[10px] text-muted-foreground font-mono hover:text-emerald-500 cursor-pointer transition-colors border border-transparent hover:border-emerald-500/20">
                                {net}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="md:col-span-3 bg-card/30 rounded-3xl border border-border flex items-center justify-center relative overflow-hidden group">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-1000" />
                      <div className="absolute inset-0 grid grid-cols-12 grid-rows-12 opacity-10 pointer-events-none">
                        {[...Array(144)].map((_, i) => (
                          <div key={i} className="border-[0.5px] border-emerald-500/20" />
                        ))}
                      </div>
                      <div className="text-center z-10 space-y-4">
                        <div className="w-16 h-16 bg-background rounded-2xl flex items-center justify-center mx-auto border border-border shadow-2xl animate-pulse">
                          <Cpu className="h-8 w-8 text-emerald-500/50" />
                        </div>
                        <p className="text-emerald-500/40 text-[10px] font-black uppercase tracking-[0.5em] animate-pulse">Synchronizing_Netlist_Data</p>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </div>
            </Tabs>
          )}
        </div>

        {/* Footer - Hidden in Viewer Mode */}
        {!selectedModelId && (
          <footer className="max-w-7xl mx-auto mt-24 py-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-muted-foreground text-xs font-medium">
            <p>&copy; 2026 FixLab Mobile Repair Learning</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-emerald-500 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-emerald-500 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-emerald-500 transition-colors">Contact Support</a>
            </div>
          </footer>
        )}
      </main>
    </div>
  );
}
