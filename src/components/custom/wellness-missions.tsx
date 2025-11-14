"use client";

import { motion } from "framer-motion";
import { Heart, Wind, Sparkles, Flower2, Footprints } from "lucide-react";
import type { WellnessMission } from "@/lib/types";

interface WellnessMissionsProps {
  missions: WellnessMission[];
  onComplete: (id: string) => void;
}

const missionIcons = {
  breathing: Wind,
  gratitude: Heart,
  mindfulness: Sparkles,
  stretch: Flower2,
  walk: Footprints,
};

const missionColors = {
  breathing: 'from-cyan-400 to-blue-400',
  gratitude: 'from-pink-400 to-rose-400',
  mindfulness: 'from-purple-400 to-indigo-400',
  stretch: 'from-green-400 to-emerald-400',
  walk: 'from-orange-400 to-amber-400',
};

export function WellnessMissions({ missions, onComplete }: WellnessMissionsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <div className="flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-purple-600" />
        <h3 className="text-lg font-bold text-gray-800">Missões de Bem-Estar</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {missions.map((mission, index) => {
          const Icon = missionIcons[mission.type];
          const colorClass = missionColors[mission.type];

          return (
            <motion.button
              key={mission.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => !mission.completed && onComplete(mission.id)}
              disabled={mission.completed}
              className={`relative overflow-hidden rounded-2xl p-4 text-left transition-all duration-300 ${
                mission.completed
                  ? 'bg-gray-100 opacity-60'
                  : 'bg-white shadow-lg hover:shadow-xl hover:scale-[1.02]'
              }`}
            >
              {/* Gradiente de fundo */}
              {!mission.completed && (
                <div className={`absolute inset-0 bg-gradient-to-br ${colorClass} opacity-10`} />
              )}

              <div className="relative z-10 flex items-start gap-3">
                {/* Ícone */}
                <div
                  className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${
                    mission.completed
                      ? 'bg-gray-200'
                      : `bg-gradient-to-br ${colorClass}`
                  }`}
                >
                  {mission.completed ? (
                    <span className="text-xl">✓</span>
                  ) : (
                    <Icon className="w-6 h-6 text-white" />
                  )}
                </div>

                {/* Conteúdo */}
                <div className="flex-1 min-w-0">
                  <h4 className={`font-bold mb-1 ${
                    mission.completed ? 'text-gray-400 line-through' : 'text-gray-800'
                  }`}>
                    {mission.title}
                  </h4>
                  <p className="text-xs text-gray-500 mb-2 line-clamp-2">
                    {mission.description}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-gray-400">
                      ⏱️ {mission.duration}
                    </span>
                  </div>
                </div>
              </div>

              {/* Badge de completado */}
              {mission.completed && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full"
                >
                  Feito!
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
