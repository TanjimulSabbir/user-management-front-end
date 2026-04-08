import { AlertCircle } from "lucide-react";

export default function EmptyState() {
    return (
        <div className="py-16 flex flex-col items-center">
            <AlertCircle size={40} className="text-slate-300" />
            <h4>No tasks found</h4>
        </div>
    );
}