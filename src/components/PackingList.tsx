'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { CheckSquare, Square, CloudRain, AlertCircle } from 'lucide-react';

interface PackingListProps {
    items: string[];
}

export default function PackingList({ items }: PackingListProps) {
    const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

    const toggleItem = (item: string) => {
        const newChecked = new Set(checkedItems);
        if (newChecked.has(item)) {
            newChecked.delete(item);
        } else {
            newChecked.add(item);
        }
        setCheckedItems(newChecked);
    };

    // Simulate weather intelligence
    const rainExpected = true;
    const sortedItems = [...items].sort((a, b) => {
        const aRain = a.toLowerCase().includes('umbrella') || a.toLowerCase().includes('rain');
        const bRain = b.toLowerCase().includes('umbrella') || b.toLowerCase().includes('rain');
        if (aRain && !bRain) return -1;
        if (!aRain && bRain) return 1;
        return 0;
    });

    return (
        <Card className="h-full border border-slate-800 bg-slate-900 shadow-xl overflow-hidden rounded-2xl backdrop-blur-[15px] flex flex-col">
            <CardHeader className="border-b border-slate-800/80 bg-slate-950/40 pb-4 shrink-0">
                <CardTitle className="flex items-center gap-3 text-slate-100">
                    <div className="flex justify-center items-center h-8 w-8 rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/30">
                        <CheckSquare className="h-4 w-4" />
                    </div>
                    <span className="text-lg font-semibold tracking-tight">Smart Packing List</span>
                </CardTitle>
            </CardHeader>
            <CardContent className="p-0 flex-1 flex flex-col min-h-0 bg-slate-900/50">
                {rainExpected && (
                    <div className="mx-4 mt-4 mb-2 flex items-start gap-3 rounded-xl bg-blue-950/40 border border-blue-900/50 p-3 text-sm text-blue-200">
                        <CloudRain className="h-5 w-5 shrink-0 text-blue-400" />
                        <div>
                            <p className="font-semibold text-blue-300">Weather Intelligence</p>
                            <p className="text-blue-200/70 text-xs mt-0.5">Scattered showers predicted. Rain gear auto-prioritized.</p>
                        </div>
                    </div>
                )}
                <div className="flex-1 overflow-y-auto p-4 scrollbar-thin scrollbar-thumb-slate-700">
                    <ul className="grid grid-cols-1 gap-2">
                        {sortedItems.map((item, index) => {
                            const isChecked = checkedItems.has(item);
                            const isPriority = rainExpected && (item.toLowerCase().includes('umbrella') || item.toLowerCase().includes('rain'));
                            return (
                                <li
                                    key={index}
                                    className={`group flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition-all duration-200 ${isChecked ? 'bg-slate-800/40 border-slate-800/50 text-slate-500' : isPriority ? 'bg-blue-900/20 border-blue-800/50 text-slate-200 shadow-[0_0_10px_rgba(37,99,235,0.05)] hover:border-blue-600/50' : 'bg-slate-800/30 border-slate-800/50 text-slate-300 hover:border-slate-700/80 hover:bg-slate-800/80'}`}
                                    onClick={() => toggleItem(item)}
                                >
                                    <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md transition-all ${isChecked ? 'bg-blue-600/80 text-white' : 'border border-slate-600 bg-slate-800 group-hover:border-blue-500'}`}>
                                        {isChecked && <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className={`text-sm font-medium transition-all ${isChecked ? 'line-through opacity-60' : ''}`}>
                                            {item}
                                        </span>
                                        {isPriority && !isChecked && (
                                            <AlertCircle className="h-3.5 w-3.5 text-blue-400" />
                                        )}
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </CardContent>
        </Card>
    );
}
