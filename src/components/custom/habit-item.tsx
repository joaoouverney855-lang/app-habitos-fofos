"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useState } from "react";

interface HabitItemProps {
  id: string;
  title: string;
  icon: string;
  completed: boolean;
  onToggle: (id: string) => void;
  category: 'wellness' | 'mindfulness' | 'physical' | 'social';
}

const categoryColors = {
  wellness: 'from-blue-400 to-cyan-400',
  mindfulness: 'from-purple-400 to-pink-400',
  physical: 'from-green-400 to-emerald-400',
  social: 'from-orange-400 to-yellow-400',
};

export function HabitItem({ id, title, icon, completed, onToggle, category }: HabitItemProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleToggle = () => {
    if (!completed) {
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 600);
    }
    onToggle(id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative"
    >
      <button
        onClick={handleToggle}
        className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 ${
          completed 
            ? 'bg-white/80 shadow-md' 
            : 'bg-white shadow-lg hover:shadow-xl hover:scale-[1.02]'
        }`}
      >
        {/* Checkbox */}
        <div className="relative flex-shrink-0">
          <div 
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
              completed 
                ? `bg-gradient-to-br ${categoryColors[category]}` 
                : 'bg-gray-100'
            }`}
          >
            {completed ? (
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
              >
                <Check className="w-6 h-6 text-white" strokeWidth={3} />
              </motion.div>
            ) : (
              <span className="text-2xl">{icon}</span>
            )}
          </div>

          {/* Animação de partículas ao completar */}
          {isAnimating && (
            <>
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full bg-gradient-to-br from-yellow-400 to-pink-400"
                  initial={{ 
                    x: 0, 
                    y: 0, 
                    opacity: 1,
                    scale: 1
                  }}
                  animate={{ 
                    x: Math.cos((i * Math.PI * 2) / 6) * 40,
                    y: Math.sin((i * Math.PI * 2) / 6) * 40,
                    opacity: 0,
                    scale: 0
                  }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
              ))}
            </>
          )}
        </div>

        {/* Texto */}
        <div className="flex-1 text-left">
          <p className={`font-medium transition-all duration-300 ${
            completed 
              ? 'text-gray-400 line-through' 
              : 'text-gray-800'
          }`}>
            {title}
          </p>
        </div>

        {/* Badge de categoria */}
        {!completed && (
          <div className={`px-3 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r ${categoryColors[category]}`}>
            {category}
          </div>
        )}
      </button>
    </motion.div>
  );
}
