"use client";

import { cn } from '@/utils';
import {
    PencilLine,
    Plus,
    Search,
    Trash2,
    AlertCircle,
    AlertTriangle
} from 'lucide-react';
import Image from 'next/image';
import { useState, useMemo } from 'react';
import CreateTaskForm from '../components/task-create-form';
import { TaskType } from '@/type';

const AdminDashboard = () => {
    const [openCreateForm, setOpenCreateForm] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [editData, setEditData] = useState<TaskType | null>(null);
    const [deleteId, setDeleteId] = useState<number | string | null>(null);
    const [allTasks, setAllTasks] = useState<TaskType[]>([
        {
            id: 1,
            title: "Design new landing page",
            assignee: "Alice",
            avatar: "https://i.pravatar.cc/150?u=alice",
            status: "In Progress",
            createdAt: "2024-01-10T10:00:00Z",
            updatedAt: "2024-01-12T14:30:00Z",
        },
    ]);
    const filteredTasks = useMemo(() => {
        return allTasks.filter(task =>
            task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            task.assignee.toLowerCase().includes(searchQuery.toLowerCase()) ||
            task.status.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [allTasks, searchQuery]);

    const handleCreateTask = (data: TaskType) => {
        if (editData) {
            setAllTasks(prev => prev.map(task =>
                task.id === editData.id ? { ...task, ...data } : task
            ));
        } else {
            const { id, createdAt, ...rest } = data;
            const newTask = {
                id: editData ? id : Date.now(),
                ...rest,
                avatar: `https://i.pravatar.cc/150?u=${data.assignee}`,
                createdAt: editData ? createdAt : new Date().toISOString(),
                updatedAt: editData ? new Date().toISOString() : undefined,
            };
            setAllTasks(prev => [...prev, newTask]);
        }
        setOpenCreateForm(false);
        setEditData(null);
    };

    const confirmDelete = () => {
        if (deleteId) {
            setAllTasks(prev => prev.filter(t => t.id !== deleteId));
            setDeleteId(null);
        }
    };

    return (
        <div className="flex min-h-screen bg-[#F8FAFC]">
            <main className="flex-1 p-8 mx-auto w-full">
                {/* Header Bar */}
                <header className="flex justify-between items-end mb-10 pb-6 border-b border-slate-200">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Admin Dashboard</h2>
                        <p className="text-slate-500 mt-1">Manage your team initiatives and task statuses.</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                type="text"
                                placeholder="Search tasks..."
                                className="pl-10 pr-4 py-2 w-64 rounded-lg bg-white border border-slate-300 text-sm text-slate-900 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all shadow-sm"
                            />
                        </div>
                        <div className="flex items-center gap-3 pl-4 border-l border-slate-300">
                            <Image height={36} width={36} alt='admin' src="https://i.pravatar.cc/150?u=admin" className="rounded-full border border-slate-300 shadow-sm" />
                        </div>
                    </div>
                </header>

                {/* Task Management Section */}
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-semibold text-slate-800">Active Tasks</h3>
                    <button
                        onClick={() => { setEditData(null); setOpenCreateForm(true); }}
                        className="cursor-pointer flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-lg font-semibold text-sm transition-all shadow-md active:scale-95"
                    >
                        <Plus size={18} />
                        Create Task
                    </button>
                </div>

                {/* Table Container */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-200">
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider border-r border-slate-200">Initiative</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider border-r border-slate-200">Assignee</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider border-r border-slate-200">Status</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                            {filteredTasks.map(row => (
                                <tr key={row.id} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-6 py-4 border-r border-slate-100">
                                        <p className="text-sm font-semibold text-slate-900">{row.title}</p>
                                        <p className="text-xs text-slate-400 mt-0.5">#TASK-{row.id}</p>
                                    </td>
                                    <td className="px-6 py-4 border-r border-slate-100">
                                        <div className="flex items-center gap-2">
                                            <Image height={28} width={28} alt={row.assignee} src={row.avatar} className="rounded-full border border-slate-200" />
                                            <span className="capitalize text-sm text-slate-700 font-medium">{row.assignee}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 border-r border-slate-100">
                                        <span className={cn(
                                            "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border",
                                            row.status === 'In Progress' && "bg-blue-50 text-blue-700 border-blue-200",
                                            row.status === 'Todo' && "bg-slate-50 text-slate-600 border-slate-200",
                                            row.status === 'Done' && "bg-emerald-50 text-emerald-700 border-emerald-200"
                                        )}>
                                            {row.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-1">
                                            <button
                                                onClick={() => { setEditData(row); setOpenCreateForm(true); }}
                                                className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-all"
                                            >
                                                <PencilLine size={16} />
                                            </button>
                                            <button
                                                onClick={() => setDeleteId(row.id)}
                                                className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-md transition-all"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {/* Empty State */}
                    {filteredTasks.length === 0 && (
                        <div className="py-16 flex flex-col items-center justify-center border-t border-slate-200 bg-white">
                            <AlertCircle size={40} className="text-slate-300 mb-3" />
                            <h4 className="text-slate-900 font-semibold">No tasks found</h4>
                            <p className="text-slate-500 text-sm">Refine your search or create a new entry.</p>
                        </div>
                    )}
                </div>
            </main>


            {/* --- DELETE CONFIRMATION MODAL --- */}
            {deleteId && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm border border-slate-200 p-6 animate-in zoom-in-95 duration-200">
                        <div className="flex items-center gap-4 mb-4 text-red-600">
                            <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center">
                                <AlertTriangle size={20} />
                            </div>
                            <h4 className="text-lg font-bold text-slate-900">Delete Task?</h4>
                        </div>
                        <p className="text-slate-500 text-sm mb-6">
                            This action cannot be undone. This task will be permanently removed from your dashboard.
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setDeleteId(null)}
                                className="flex-1 px-4 py-2 text-sm font-semibold text-slate-600 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors border border-slate-200"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmDelete}
                                className="flex-1 px-4 py-2 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-all shadow-sm active:scale-95"
                            >
                                Delete Task
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal Overlay */}
            {openCreateForm && (
                <div className='fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-opacity'>
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg border border-slate-200 animate-in zoom-in-95 duration-200">
                        <CreateTaskForm
                            editData={editData}
                            onClose={() => { setOpenCreateForm(false); setEditData(null); }}
                            onSubmit={handleCreateTask}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;