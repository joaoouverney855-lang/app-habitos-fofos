"use client";

import { motion } from "framer-motion";
import { TrendingUp, Target, Award, Calendar } from "lucide-react";
import type { UserProgress } from "@/lib/types";

interface StatsDashboardProps {
  progress: UserProgress;
}

export function StatsDashboard({ progress }: StatsDashboardProps) {
  const stats = [
    {
      icon: Target,
      label: 'Taxa de Conclusão',
      value: `${progress.completionRate || 0}%`,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'from-purple-50 to-pink-50',
    },
    {
      icon: Award,
      label: 'Melhor Dia',
      value: progress.bestDay || 'Hoje!',
      color: 'from-orange-500 to-yellow-500',
      bgColor: 'from-orange-50 to-yellow-50',
    },
    {
      icon: TrendingUp,
      label: 'Sequência',
      value: `${progress.streak} dias`,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'from-green-50 to-emerald-50',
    },
    {
      icon: Calendar,
      label: 'Esta Semana',
      value: `${progress.weeklyProgress.reduce((a, b) => a + b, 0)} hábitos`,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'from-blue-50 to-cyan-50',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <h3 className="text-lg font-bold text-gray-800">Suas Estatísticas</h3>

      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-gradient-to-br ${stat.bgColor} rounded-2xl p-4 shadow-md`}
            >
              <div className="flex flex-col gap-2">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-xl font-bold text-gray-800">{stat.value}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
