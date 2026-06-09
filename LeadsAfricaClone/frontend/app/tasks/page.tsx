'use client';

import { useState, useEffect } from 'react';
import { taskAPI } from '@/lib/api';
import { Clock, DollarSign, CheckCircle, AlertCircle } from 'lucide-react';

interface Task {
    id: string;
    title: string;
    description: string;
    reward: number;
    category: string;
    timeEstimate: number;
    status: string;
}

export default function Tasks() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [completingId, setCompletingId] = useState<string | null>(null);
    const [completed, setCompleted] = useState<string[]>([]);

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const response = await taskAPI.getTasks();
            setTasks(response.data.tasks);
            setLoading(false);
        } catch (err) {
            setError('Failed to load tasks');
            setLoading(false);
        }
    };

    const handleCompleteTask = async (taskId: string) => {
        const user = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('user') || '{}') : {};

        if (!user.id) {
            setError('Please login to complete tasks');
            return;
        }

        setCompletingId(taskId);
        try {
            await taskAPI.completeTask(taskId, user.id);
            setCompleted([...completed, taskId]);
            setTimeout(() => setCompletingId(null), 2000);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to complete task');
            setCompletingId(null);
        }
    };

    const getCategoryColor = (category: string) => {
        const colors: Record<string, string> = {
            survey: 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-200',
            video: 'bg-pink-100 text-pink-700 dark:bg-pink-900 dark:text-pink-200',
            test: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200',
            review: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200',
        };
        return colors[category] || 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200';
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-950 dark:to-slate-900 p-4 md:p-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                        Available Tasks
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        Complete tasks and earn money instantly
                    </p>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
                    </div>
                )}

                {/* Tasks Grid */}
                {loading ? (
                    <div className="flex items-center justify-center py-20">
                        <div className="text-center">
                            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
                            <p className="text-gray-600 dark:text-gray-400">Loading tasks...</p>
                        </div>
                    </div>
                ) : tasks.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-gray-600 dark:text-gray-400 mb-4">No tasks available right now</p>
                        <p className="text-sm text-gray-500 dark:text-gray-500">Check back soon for new opportunities!</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {tasks.map((task) => (
                            <div
                                key={task.id}
                                className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
                            >
                                {/* Category Badge */}
                                <div className="mb-4">
                                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(task.category)}`}>
                                        {task.category.charAt(0).toUpperCase() + task.category.slice(1)}
                                    </span>
                                </div>

                                {/* Title and Description */}
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                                    {task.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                                    {task.description}
                                </p>

                                {/* Task Details */}
                                <div className="flex items-center justify-between mb-6 py-4 border-y border-gray-200 dark:border-slate-700">
                                    <div className="flex items-center gap-2 text-green-600 font-semibold">
                                        <DollarSign className="w-5 h-5" />
                                        <span>{task.reward.toFixed(2)}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                                        <Clock className="w-5 h-5" />
                                        <span className="text-sm">{task.timeEstimate} min</span>
                                    </div>
                                </div>

                                {/* Action Button */}
                                {completed.includes(task.id) ? (
                                    <button className="w-full bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 font-semibold py-3 rounded-lg flex items-center justify-center gap-2">
                                        <CheckCircle className="w-5 h-5" />
                                        Completed
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => handleCompleteTask(task.id)}
                                        disabled={completingId === task.id}
                                        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 rounded-lg transition-all"
                                    >
                                        {completingId === task.id ? 'Processing...' : 'Start Task'}
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                )}

                {/* Stats */}
                {tasks.length > 0 && (
                    <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg text-center">
                            <p className="text-gray-600 dark:text-gray-400 mb-2">Total Tasks</p>
                            <p className="text-3xl font-bold text-gray-900 dark:text-white">{tasks.length}</p>
                        </div>
                        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg text-center">
                            <p className="text-gray-600 dark:text-gray-400 mb-2">Total Available</p>
                            <p className="text-3xl font-bold text-green-600">
                                ${tasks.reduce((sum, task) => sum + task.reward, 0).toFixed(2)}
                            </p>
                        </div>
                        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg text-center">
                            <p className="text-gray-600 dark:text-gray-400 mb-2">Completed</p>
                            <p className="text-3xl font-bold text-blue-600">{completed.length}</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
