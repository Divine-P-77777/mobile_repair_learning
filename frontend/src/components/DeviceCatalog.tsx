'use client';

import React, { useState } from 'react';
import { BRANDS, MODELS } from '@/lib/constants';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, Tag } from 'lucide-react';

export default function DeviceCatalog({ onSelect }: { onSelect: (id: number) => void }) {
    const [search, setSearch] = useState('');
    const [selectedBrand, setSelectedBrand] = useState<number | null>(null);

    const filteredModels = MODELS.filter(model => {
        const matchesSearch = model.name.toLowerCase().includes(search.toLowerCase());
        const matchesBrand = selectedBrand ? model.brandId === selectedBrand : true;
        return matchesSearch && matchesBrand;
    });

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row gap-6 items-center justify-between bg-card/50 p-6 rounded-2xl border border-border backdrop-blur-sm shadow-xl">
                <div className="relative w-full max-w-md">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search device models..."
                        className="pl-12 bg-background border-border h-11 rounded-xl focus:ring-2 focus:ring-emerald-500/20 transition-all font-medium"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <div className="flex gap-2 p-1 bg-background/50 rounded-xl border border-border overflow-x-auto no-scrollbar max-w-full">
                    <button
                        onClick={() => setSelectedBrand(null)}
                        className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${!selectedBrand
                            ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/20'
                            : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                            }`}
                    >
                        All Units
                    </button>
                    {BRANDS.map(brand => (
                        <button
                            key={brand.id}
                            onClick={() => setSelectedBrand(brand.id)}
                            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${selectedBrand === brand.id
                                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/20'
                                : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                                }`}
                        >
                            {brand.name}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredModels.map(model => (
                    <Card
                        key={model.id}
                        className="group cursor-pointer bg-card border-border hover:border-emerald-500/50 transition-all overflow-hidden hover:-translate-y-1 hover:shadow-2xl active:scale-[0.98]"
                        onClick={() => onSelect(model.id)}
                    >
                        <div className="relative h-48 overflow-hidden bg-muted">
                            <img
                                src={model.thumbnail}
                                alt={model.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                            <div className="absolute bottom-4 left-4 flex gap-2">
                                <span className="px-2 py-0.5 bg-emerald-500/90 text-white text-[9px] font-black uppercase tracking-widest rounded-full backdrop-blur-md">
                                    NEW
                                </span>
                            </div>
                        </div>
                        <CardHeader className="p-5 space-y-1">
                            <div className="flex items-center gap-2 text-emerald-500 text-[10px] font-black uppercase tracking-[0.2em] mb-1">
                                <Tag className="h-3 w-3" />
                                {BRANDS.find(b => b.id === model.brandId)?.name}
                            </div>
                            <CardTitle className="text-xl font-black tracking-tight group-hover:text-emerald-500 transition-colors italic">
                                {model.name}
                            </CardTitle>
                            <p className="text-xs text-muted-foreground font-medium line-clamp-2 leading-relaxed">
                                Professional grade boardview and signal path schematics available for this module.
                            </p>
                        </CardHeader>
                    </Card>
                ))}
            </div>
        </div>
    );
}
