// ───────────────────────────────────────────────────────
// Admin Dashboard — Overview Cards + Quick Actions
// ───────────────────────────────────────────────────────

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FolderKanban, Briefcase, Mail, Eye, Plus, ArrowUpRight
} from 'lucide-react';

interface DashboardStats {
  projects: number;
  experiences: number;
  unreadMessages: number;
  visitors: number;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    projects: 0, experiences: 0, unreadMessages: 0, visitors: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api';

      try {
        const [projects, experiences, messages, analytics] = await Promise.allSettled([
          fetch(`${API}/projects`, { credentials: 'include' }).then(r => r.json()),
          fetch(`${API}/experience`, { credentials: 'include' }).then(r => r.json()),
          fetch(`${API}/contact/count`, { credentials: 'include' }).then(r => r.json()),
          fetch(`${API}/analytics/visitors`).then(r => r.json()),
        ]);

        setStats({
          projects: projects.status === 'fulfilled' ? projects.value.length : 0,
          experiences: experiences.status === 'fulfilled' ? experiences.value.length : 0,
          unreadMessages: messages.status === 'fulfilled' ? messages.value.unreadCount : 0,
          visitors: analytics.status === 'fulfilled' ? analytics.value.visitorCount : 0,
        });
      } catch {}
    };

    fetchStats();
  }, []);

  const statCards = [
    { label: 'Total Projects', value: stats.projects, icon: FolderKanban, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { label: 'Experience Entries', value: stats.experiences, icon: Briefcase, color: 'text-purple-400', bg: 'bg-purple-400/10' },
    { label: 'Unread Messages', value: stats.unreadMessages, icon: Mail, color: 'text-green-400', bg: 'bg-green-400/10' },
    { label: 'Total Visitors', value: stats.visitors, icon: Eye, color: 'text-orange-400', bg: 'bg-orange-400/10' },
  ];

  const quickActions = [
    { label: 'Add Project', href: '/admin/projects', icon: Plus },
    { label: 'View Messages', href: '/admin/messages', icon: Mail },
    { label: 'Edit Profile', href: '/admin/profile', icon: ArrowUpRight },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-text-primary mb-2">Dashboard</h1>
        <p className="text-text-muted text-sm">Welcome back, Saran. Here&apos;s an overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, i) => (
          <motion.div
            key={card.label}
            className="glass-card p-5 hover:border-border-hover transition-all duration-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center`}>
                <card.icon className={`w-5 h-5 ${card.color}`} />
              </div>
            </div>
            <p className="text-3xl font-bold text-text-primary mb-1">{card.value}</p>
            <p className="text-sm text-text-muted">{card.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          {quickActions.map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-bg-tertiary border border-border
                         text-sm text-text-secondary hover:text-text-primary hover:border-border-hover
                         transition-all duration-300"
            >
              <action.icon className="w-4 h-4" />
              {action.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
