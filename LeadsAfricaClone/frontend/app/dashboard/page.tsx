'use client';

import { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, Wallet, Users } from 'lucide-react';

export default function Dashboard() {
    const [stats, setStats] = useState({
        balance: 0,
        earnings: 0,
        tasksCompleted: 0,
        referrals: 0,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulated data fetch
        setTimeout(() => {
            setStats({
                balance: 5250.50,
                earnings: 12450.00,
                tasksCompleted: 48,
                referrals: 12,
            });
            setLoading(false);
        }, 500);
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-950 dark:to-slate-900 p-4 md:p-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                        Welcome back! 👋
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        Here's what you've earned so far today
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {/* Balance Card */}
                    <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                                Total Balance
                            </h3>
                            <Wallet className="w-5 h-5 text-blue-600" />
                        </div>
                        <p className="text-3xl font-bold text-gray-900 dark:text-white">
                            ${loading ? '...' : stats.balance.toFixed(2)}
                        </p>
                        <p className="text-xs text-green-600 mt-2">↑ +12% this month</p>
                    </div>

                    {/* Earnings Card */}
                    <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                                Total Earnings
                            </h3>
                            <TrendingUp className="w-5 h-5 text-green-600" />
                        </div>
                        <p className="text-3xl font-bold text-gray-900 dark:text-white">
                            ${loading ? '...' : stats.earnings.toFixed(2)}
                        </p>
                        <p className="text-xs text-green-600 mt-2">↑ All time</p>
                    </div>

                    {/* Tasks Card */}
                    <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                                Tasks Completed
                            </h3>
                            <BarChart3 className="w-5 h-5 text-purple-600" />
                        </div>
                        <p className="text-3xl font-bold text-gray-900 dark:text-white">
                            {loading ? '...' : stats.tasksCompleted}
                        </p>
                        <p className="text-xs text-gray-500 mt-2">Last 30 days</p>
                    </div>

                    {/* Referrals Card */}
                    <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                                Referrals
                            </h3>
                            <Users className="w-5 h-5 text-orange-600" />
                        </div>
                        <p className="text-3xl font-bold text-gray-900 dark:text-white">
                            {loading ? '...' : stats.referrals}
                        </p>
                        <p className="text-xs text-gray-500 mt-2">Active referrals</p>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg">
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                            Quick Actions
                        </h3>
                        <div className="space-y-3">
                            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition-all">
                                Complete Task
                            </button>
                            <button className="w-full bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 text-gray-900 dark:text-white font-medium py-3 rounded-lg transition-all">
                                Invite Friends
                            </button>
                            <button className="w-full bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 text-gray-900 dark:text-white font-medium py-3 rounded-lg transition-all">
                                Withdraw Funds
                            </button>
                        </div>
                    </div>

                    <div className="md:col-span-2 bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg">
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                            Recent Activity
                        </h3>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-slate-700">
                                <div>
                                    <p className="font-medium text-gray-900 dark:text-white">
                                        Completed Survey Task
                                    </p>
                                    <p className="text-sm text-gray-500">2 hours ago</p>
                                </div>
                                <span className="text-green-600 font-semibold">+$5.00</span>
                            </div>
                            <div className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-slate-700">
                                <div>
                                    <p className="font-medium text-gray-900 dark:text-white">
                                        Referral Bonus
                                    </p>
                                    <p className="text-sm text-gray-500">1 day ago</p>
                                </div>
                                <span className="text-green-600 font-semibold">+$25.00</span>
                            </div>
                            <div className="flex items-center justify-between py-3">
                                <div>
                                    <p className="font-medium text-gray-900 dark:text-white">
                                        Withdrawal
                                    </p>
                                    <p className="text-sm text-gray-500">3 days ago</p>
                                </div>
                                <span className="text-red-600 font-semibold">-$100.00</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
