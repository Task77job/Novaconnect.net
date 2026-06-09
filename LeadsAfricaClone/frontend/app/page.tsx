'use client';

import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';

export default function Home() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-950 dark:to-slate-900">
            {/* Navigation */}
            <nav className="flex items-center justify-between p-6 max-w-7xl mx-auto">
                <div className="text-2xl font-bold text-blue-600">LeadsHub</div>
                <div className="flex gap-4">
                    <Link href="/login" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                        Login
                    </Link>
                    <Link href="/signup" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-all">
                        Sign Up
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-6 py-20 text-center">
                <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                    Earn Smart, Live Better
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
                    Join thousands earning daily through tasks, referrals, and sponsored activities on our premium digital platform.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/signup" className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2 font-semibold">
                        Get Started <ArrowRight className="w-5 h-5" />
                    </Link>
                    <Link href="/learn-more" className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg hover:bg-blue-50 dark:hover:bg-slate-800 transition-all font-semibold">
                        Learn More
                    </Link>
                </div>
            </section>

            {/* Features */}
            <section className="max-w-7xl mx-auto px-6 py-20">
                <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
                    Why Choose LeadsHub?
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        {
                            title: 'Instant Payouts',
                            description: 'Withdraw your earnings instantly to your bank account or preferred payment method.',
                        },
                        {
                            title: 'Lucrative Tasks',
                            description: 'Complete surveys, tests, and activities that pay $5-$50 each based on difficulty.',
                        },
                        {
                            title: 'Referral Bonuses',
                            description: 'Earn 20% commission from your referrals lifetime. Build passive income.',
                        },
                        {
                            title: 'Secure Platform',
                            description: 'Your data is encrypted and protected. We never share your information.',
                        },
                        {
                            title: 'Mobile Friendly',
                            description: 'Earn anywhere, anytime. Our app works perfectly on all devices.',
                        },
                        {
                            title: 'Support 24/7',
                            description: 'Our support team is always ready to help. Live chat available round the clock.',
                        },
                    ].map((feature, i) => (
                        <div key={i} className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all">
                            <div className="bg-blue-100 dark:bg-blue-900 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                                <Check className="w-6 h-6 text-blue-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                {feature.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="max-w-7xl mx-auto px-6 py-20">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-12 text-center text-white">
                    <h2 className="text-4xl font-bold mb-4">Ready to start earning?</h2>
                    <p className="text-blue-100 mb-8 max-w-xl mx-auto">
                        Join over 50,000 members already earning money on LeadsHub. No experience needed.
                    </p>
                    <Link href="/signup" className="bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition-all font-semibold inline-flex items-center gap-2">
                        Create Free Account <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-gray-200 dark:border-slate-700 py-12">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                        <div>
                            <div className="text-2xl font-bold text-blue-600 mb-4">LeadsHub</div>
                            <p className="text-gray-600 dark:text-gray-400">Earn smart, live better.</p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Platform</h4>
                            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                                <li><Link href="/tasks" className="hover:text-blue-600">Tasks</Link></li>
                                <li><Link href="/referrals" className="hover:text-blue-600">Referrals</Link></li>
                                <li><Link href="/dashboard" className="hover:text-blue-600">Dashboard</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Company</h4>
                            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                                <li><Link href="/about" className="hover:text-blue-600">About</Link></li>
                                <li><Link href="/blog" className="hover:text-blue-600">Blog</Link></li>
                                <li><Link href="/contact" className="hover:text-blue-600">Contact</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Legal</h4>
                            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                                <li><Link href="/privacy" className="hover:text-blue-600">Privacy</Link></li>
                                <li><Link href="/terms" className="hover:text-blue-600">Terms</Link></li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-gray-200 dark:border-slate-700 pt-8 text-center text-gray-600 dark:text-gray-400">
                        <p>&copy; 2024 LeadsHub. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
