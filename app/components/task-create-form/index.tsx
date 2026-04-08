"use client";

import { TaskFormValues, taskSchema } from "@/schema/create.task";
import { TaskType } from "@/type";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, X, ChevronDown } from "lucide-react";
import { useForm } from "react-hook-form";

interface Props {
    onClose: () => void;
    onSubmit: (data: TaskType) => void | Promise<void>;
    editData?: TaskType | null;
}

const TaskCreateForm = ({ onClose, onSubmit, editData }: Props) => {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<TaskFormValues>({
        resolver: zodResolver(taskSchema),
        defaultValues: {
            title: editData?.title || "",
            status: editData?.status || "Todo",
            assignee: editData?.assignee || "",
            avatar: editData?.avatar || "https://i.pravatar.cc/150?u=default",
        },
    });

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-[2px] p-4">
            {/* Container */}
            <div className="w-full max-w-[440px] bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in duration-150">

                {/* Header */}
                <div className="px-6 py-4 flex items-center justify-between border-b border-slate-100">
                    <h2 className="text-base font-semibold text-slate-900">
                        {editData ? "Edit Task" : "New Task"}
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        className="text-slate-400 hover:text-slate-600 transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Form Body */}
                <form
                    onSubmit={handleSubmit(async (data) => {
                        await onSubmit(data as TaskType);
                        onClose();
                    })}
                    className="p-6 space-y-5"
                >
                    {/* Title - Forced high contrast text */}
                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-slate-700">
                            Task Title
                        </label>
                        <input
                            {...register("title")}
                            autoFocus
                            placeholder="e.g. Design system update"
                            // text-slate-900 forces dark text, bg-white forces light background
                            className={`w-full px-3 py-2 text-slate-900 bg-white border rounded-md outline-none transition-all
                ${errors.title
                                    ? "border-red-500 focus:ring-2 focus:ring-red-100"
                                    : "border-slate-300 focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600"
                                }`}
                        />
                        {errors.title && (
                            <p className="text-xs text-red-600 flex items-center gap-1">
                                <AlertCircle size={14} /> {errors.title.message}
                            </p>
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {/* Assignee */}
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-slate-700">
                                Assignee
                            </label>
                            <div className="relative">
                                <select
                                    {...register("assignee")}
                                    className="w-full pl-3 pr-8 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-md outline-none appearance-none focus:border-indigo-600 cursor-pointer"
                                >
                                    <option value="">Unassigned</option>
                                    <option value="jane">Jane Doe</option>
                                    <option value="john">John Smith</option>
                                </select>
                                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                            </div>
                        </div>

                        {/* Status */}
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-slate-700">
                                Status
                            </label>
                            <div className="relative">
                                <select
                                    {...register("status")}
                                    className="w-full pl-3 pr-8 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-md outline-none appearance-none focus:border-indigo-600 cursor-pointer"
                                >
                                    <option value="Todo">Todo</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Done">Done</option>
                                </select>
                                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="pt-4 flex items-center justify-end gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 cursor-pointer text-sm font-medium text-slate-600 bg-slate-50 hover:bg-slate-100 rounded-md transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-4 py-2 text-sm cursor-pointer font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-md transition-all disabled:opacity-50 shadow-sm"
                        >
                            {isSubmitting ? "Saving..." : editData?.id ? "Update Task" : "Create Task"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TaskCreateForm;