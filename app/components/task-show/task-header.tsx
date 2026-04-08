"use client";

import { Search } from "lucide-react";
import Image from "next/image";

interface Props {
    searchQuery: string;
    setSearchQuery: (val: string) => void;
}

export default function DashboardHeader({ searchQuery, setSearchQuery }: Props) {
    return (
        <header className="flex justify-between items-end mb-10 pb-6 border-b border-slate-200">
            <div>
                <h2 className="text-3xl font-bold text-slate-900">Admin Dashboard</h2>
                <p className="text-slate-500 mt-1">
                    Manage your team initiatives and task statuses.
                </p>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search tasks..."
                        className="pl-10 pr-4 py-2 w-64 rounded-lg border border-slate-300 text-sm"
                    />
                </div>

                <Image
                    height={36}
                    width={36}
                    alt="admin"
                    src="https://i.pravatar.cc/150?u=admin"
                    className="rounded-full border"
                />
            </div>
        </header>
    );
}