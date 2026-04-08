import { AlertTriangle } from "lucide-react";

export default function DeleteModal({ onCancel, onConfirm }: any) {
    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50">
            <div className="bg-white p-6 rounded-xl">
                <AlertTriangle />
                <p>Delete this task?</p>

                <button onClick={onCancel}>Cancel</button>
                <button onClick={onConfirm}>Delete</button>
            </div>
        </div>
    );
}