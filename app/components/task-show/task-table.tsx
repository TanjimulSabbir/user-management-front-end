import TaskRow from "./TaskRow";
import { TaskType } from "@/type";

interface Props {
    tasks: TaskType[];
    onEdit: (task: TaskType) => void;
    onDelete: (id: number | string) => void;
}

export default function TaskTable({ tasks, onEdit, onDelete }: Props) {
    return (
        <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
            <table className="w-full">
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Assignee</th>
                        <th>Status</th>
                        <th />
                    </tr>
                </thead>

                <tbody>
                    {tasks.map(row => (
                        <TaskRow key={row.id} row={row} onEdit={onEdit} onDelete={onDelete} />
                    ))}
                </tbody>
            </table>
        </div>
    );
}