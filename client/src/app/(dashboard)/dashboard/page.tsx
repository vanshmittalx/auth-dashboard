"use client";

import { useAuth } from "@/context/AuthContext";
import { Navbar } from "@/components/Navbar";
import { TaskList } from "@/components/TaskList";
import { TaskForm } from "@/components/TaskForm";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<any>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
      if (!loading && !user) {
          router.push("/login");
      }
  }, [user, loading, router]);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return null;

  const handleTaskSuccess = () => {
    setShowForm(false);
    setEditingTask(null);
    setRefreshTrigger((prev) => prev + 1);
  };

  const handleEdit = (task: any) => {
      setEditingTask(task);
      setShowForm(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">My Tasks</h1>
          <Button onClick={() => setShowForm(true)}>
            <Plus className="mr-2 h-4 w-4" /> New Task
          </Button>
        </div>
        
        <TaskList refreshTrigger={refreshTrigger} onEdit={handleEdit} />

        {showForm && (
            <TaskForm 
                onSuccess={handleTaskSuccess} 
                onCancel={() => { setShowForm(false); setEditingTask(null); }} 
                initialData={editingTask}
            />
        )}
      </main>
    </div>
  );
}
