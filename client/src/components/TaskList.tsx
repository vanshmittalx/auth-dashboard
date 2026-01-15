"use client";

import { useState, useEffect } from "react";
import api from "@/lib/api";
import { Button } from "./ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/Card";
import { Edit2, Trash2, CheckCircle, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

interface Task {
  _id: string;
  title: string;
  description: string;
  status: "pending" | "in-progress" | "completed";
}

interface TaskListProps {
    refreshTrigger: number;
    onEdit: (task: Task) => void;
}

export function TaskList({ refreshTrigger, onEdit }: TaskListProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      const { data } = await api.get("/tasks");
      setTasks(data);
    } catch (error) {
      console.error("Failed to fetch tasks", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [refreshTrigger]);

  const deleteTask = async (id: string) => {
    if (confirm("Are you sure?")) {
      try {
        await api.delete(`/tasks/${id}`);
        setTasks(tasks.filter((t) => t._id !== id));
      } catch (error) {
        console.error("Failed to delete task", error);
      }
    }
  };

  const toggleStatus = async (task: Task) => {
    const newStatus = task.status === "completed" ? "pending" : "completed";
    try {
      const { data } = await api.put(`/tasks/${task._id}`, { status: newStatus });
      setTasks(tasks.map((t) => (t._id === task._id ? data : t)));
    } catch (error) {
       console.error("Failed to update status", error);
    }
  };

  if (loading) return <div>Loading tasks...</div>;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {tasks.length === 0 && <p className="col-span-full text-center text-gray-500">No tasks found. Create one!</p>}
      {tasks.map((task) => (
        <Card key={task._id} className="relative">
          <CardHeader className="pb-2">
            <CardTitle className={cn("text-lg flex justify-between items-start", task.status === "completed" && "line-through text-gray-400")}>
                {task.title}
                <button onClick={() => toggleStatus(task)}>
                    {task.status === "completed" ? <CheckCircle className="text-green-500 h-5 w-5" /> : <Circle className="text-gray-300 h-5 w-5" />}
                </button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">{task.description}</p>
            <div className="flex justify-end space-x-2">
              <Button variant="ghost" size="sm" onClick={() => onEdit(task)}>
                <Edit2 className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => deleteTask(task._id)} className="text-red-500">
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
