import { PencilLine, Trash2 } from "lucide-react";
import Image from "next/image";
import { TaskType } from "@/type";
import { cn } from "@/utils";

interface Props {
    row: TaskType;
    onEdit: (task: TaskType) => void;
    onDelete: (id: number | string) => void;
}

export default function TaskRow({ row, onEdit, onDelete }: Props) {
    return (
        <tr className="hover:bg-slate-50/50">
            <td className="px-6 py-4">
                <p className="text-sm font-semibold">{row.title}</p>
                <p className="text-xs text-slate-400">#TASK-{row.id}</p>
            </td>

            <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                    <Image src={row.avatar} alt={row.assignee} width={28} height={28} className="rounded-full" />
                    <span>{row.assignee}</span>
                </div>
            </td>

            <td className="px-6 py-4">
                <span className={cn(
                    "px-2 py-1 text-xs rounded border",
                    row.status === "In Progress" && "bg-blue-50 text-blue-700",
                    row.status === "Todo" && "bg-slate-50",
                    row.status === "Done" && "bg-emerald-50 text-emerald-700"
                )}>
                    {row.status}
                </span>
            </td>

            <td className="px-6 py-4 text-right">
                <button onClick={() => onEdit(row)}>
                    <PencilLine size={16} />
                </button>
                <button onClick={() => onDelete(row.id)}>
                    <Trash2 size={16} />
                </button>
            </td>
        </tr>
    );
}