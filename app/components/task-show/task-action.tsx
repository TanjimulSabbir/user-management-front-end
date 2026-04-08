import { Plus } from "lucide-react";

export default function TaskActions({ onCreate }: { onCreate: () => void }) {
    return (
        <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-slate-800">Active Tasks</h3>

            <button
                onClick={onCreate}
                className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-lg"
            >
                <Plus size={18} />
                Create Task
            </button>
        </div>
    );
}