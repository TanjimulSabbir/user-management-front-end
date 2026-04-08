"use client";

import { useState, useMemo } from "react";
import { TaskType } from "@/type";
import CreateTaskForm from "../../components/task-create-form";

import DashboardHeader from "./task-header";
import TaskActions from "./task-action";
import TaskTable from "./task-table";
import EmptyState from "./empty-state";
import DeleteModal from "./task-delete-modal";

const AdminDashboard = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [openCreateForm, setOpenCreateForm] = useState(false);
    const [editData, setEditData] = useState<TaskType | null>(null);
    const [deleteId, setDeleteId] = useState<number | string | null>(null);

    const [allTasks, setAllTasks] = useState<TaskType[]>([
        { id: 1, title: "Fix Bug #123", assignee: "jane", status: "In Progress", avatar: "", createdAt: "", updatedAt: "" },
    ]);

    const filteredTasks = useMemo(() => {
        return allTasks.filter(task =>
            task.title.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [allTasks, searchQuery]);

    const handleCreateTask = (data: TaskType) => {
        if (editData) {
            setAllTasks(prev =>
                prev.map(task => task.id === editData.id ? { ...task, ...data } : task)
            );
        } else {
            setAllTasks(prev => [...prev, { ...data, id: Date.now() }]);
        }

        setEditData(null);
        setOpenCreateForm(false);
    };

    const confirmDelete = () => {
        setAllTasks(prev => prev.filter(t => t.id !== deleteId));
        setDeleteId(null);
    };

    return (
        <div className="flex min-h-screen bg-[#F8FAFC]">
            <main className="flex-1 p-8">

                <DashboardHeader searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

                <TaskActions onCreate={() => {
                    setEditData(null);
                    setOpenCreateForm(true);
                }} />

                {filteredTasks.length > 0 ? (
                    <TaskTable
                        tasks={filteredTasks}
                        onEdit={(task) => {
                            setEditData(task);
                            setOpenCreateForm(true);
                        }}
                        onDelete={(id) => setDeleteId(id)}
                    />
                ) : (
                    <EmptyState />
                )}
            </main>

            {deleteId && (
                <DeleteModal
                    onCancel={() => setDeleteId(null)}
                    onConfirm={confirmDelete}
                />
            )}

            {openCreateForm && (
                <CreateTaskForm
                    editData={editData}
                    onClose={() => setOpenCreateForm(false)}
                    onSubmit={handleCreateTask}
                />
            )}
        </div>
    );
};

export default AdminDashboard;