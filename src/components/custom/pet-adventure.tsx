"use client";

import { motion } from "framer-motion";
import { Cloud, Trees, Waves, Home } from "lucide-react";
import type { PetState } from "@/lib/types";

interface PetAdventureProps {
  pet: PetState;
  onAdventureChange: (adventure: 'sky' | 'forest' | 'beach' | 'home') => void;
}

const adventures = [
  {
    id: 'home' as const,
    name: 'Casa',
    icon: Home,
    gradient: 'from-orange-200 via-yellow-200 to-pink-200',
    requiredEnergy: 0,
  },
  {
    id: 'sky' as const,
    name: 'Céu',
    icon: Cloud,
    gradient: 'from-sky-300 via-blue-300 to-indigo-300',
    requiredEnergy: 30,
  },
  {
    id: 'forest' as const,
    name: 'Floresta',
    icon: Trees,
    gradient: 'from-green-300 via-emerald-300 to-teal-300',
    requiredEnergy: 60,
  },
  {
    id: 'beach' as const,
    name: 'Praia',
    icon: Waves,
    gradient: 'from-cyan-300 via-blue-300 to-purple-300',
    requiredEnergy: 90,
  },
];

export function PetAdventure({ pet, onAdventureChange }: PetAdventureProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-3xl p-6 shadow-lg"
    >
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-1">Aventuras</h3>
          <p className="text-sm text-gray-600">
            Complete hábitos para explorar novos lugares!
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {adventures.map((adventure, index) => {
            const Icon = adventure.icon;
            const isUnlocked = pet.energy >= adventure.requiredEnergy;
            const isCurrent = pet.currentAdventure === adventure.id;

            return (
              <motion.button
                key={adventure.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => isUnlocked && onAdventureChange(adventure.id)}
                disabled={!isUnlocked}
                className={`relative overflow-hidden rounded-2xl p-4 transition-all duration-300 ${
                  isUnlocked
                    ? isCurrent
                      ? 'ring-4 ring-purple-500 ring-offset-2 shadow-xl'
                      : 'hover:scale-105 shadow-lg'
                    : 'opacity-50 cursor-not-allowed'
                }`}
              >
                {/* Gradiente de fundo base - MAIS FORTE E VISÍVEL */}
                <div className={`absolute inset-0 bg-gradient-to-br ${adventure.gradient} opacity-90`} />

                {/* 🏡 CASA - Ambiente acolhedor e MUITO MAIS VISÍVEL */}
                {adventure.id === 'home' && (
                  <div className="absolute inset-0">
                    {/* Janela grande com detalhes claros */}
                    <div className="absolute top-2 right-3 w-12 h-12 bg-sky-300/80 rounded-xl border-3 border-yellow-400/80 shadow-lg">
                      <div className="absolute inset-0 grid grid-cols-2 gap-1 p-1">
                        <div className="bg-white/70 rounded-md shadow-sm" />
                        <div className="bg-white/70 rounded-md shadow-sm" />
                        <div className="bg-white/70 rounded-md shadow-sm" />
                        <div className="bg-white/70 rounded-md shadow-sm" />
                      </div>
                      {/* Luz da janela */}
                      <div className="absolute -inset-2 bg-yellow-200/40 rounded-xl blur-md" />
                    </div>
                    
                    {/* Luminária pendente MAIOR e mais visível */}
                    <div className="absolute top-0 left-4">
                      <div className="w-1 h-4 bg-gray-600/60 rounded-full" />
                      <div className="w-6 h-5 bg-yellow-300/90 rounded-b-full shadow-xl border-2 border-yellow-400/60" />
                      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-10 h-10 bg-yellow-200/60 rounded-full blur-lg" />
                    </div>

                    {/* Planta decorativa GRANDE */}
                    <div className="absolute bottom-3 left-2">
                      <div className="w-8 h-10 bg-green-500/70 rounded-t-full shadow-md" />
                      <div className="absolute top-2 left-1 w-4 h-6 bg-green-600/80 rounded-full" />
                      <div className="absolute top-1 right-1 w-4 h-7 bg-emerald-500/70 rounded-full" />
                      <div className="absolute top-0 left-2 w-3 h-4 bg-lime-400/80 rounded-full" />
                    </div>

                    {/* Mesinha com vaso MAIOR */}
                    <div className="absolute bottom-4 right-3">
                      <div className="w-10 h-2 bg-orange-400/80 rounded-t-lg shadow-md" />
                      <div className="w-8 h-5 mx-auto bg-orange-500/70 rounded-b-lg" />
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-5 h-5 bg-pink-400/80 rounded-full shadow-lg" />
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-2 h-2 bg-yellow-400/90 rounded-full" />
                    </div>

                    {/* Tapete fofo MAIOR */}
                    <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-16 h-4 bg-pink-300/70 rounded-full shadow-md">
                      <div className="absolute inset-0 bg-gradient-to-r from-pink-400/40 via-pink-300/40 to-pink-400/40 rounded-full" />
                    </div>

                    {/* Chão texturizado MAIS VISÍVEL */}
                    <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-orange-300/60 to-transparent">
                      <div className="absolute inset-0 opacity-50">
                        <div className="absolute bottom-1 left-3 w-2 h-2 bg-orange-400 rounded-full" />
                        <div className="absolute bottom-2 left-7 w-2 h-2 bg-orange-400 rounded-full" />
                        <div className="absolute bottom-1 right-4 w-2 h-2 bg-orange-400 rounded-full" />
                        <div className="absolute bottom-2 right-8 w-2 h-2 bg-orange-400 rounded-full" />
                      </div>
                    </div>

                    {/* Quadro na parede */}
                    <div className="absolute top-4 left-2 w-6 h-5 bg-purple-300/70 rounded-lg border-2 border-purple-400/60 shadow-md" />
                  </div>
                )}

                {/* ☁️ CÉU - Etéreo e MUITO MAIS VISÍVEL */}
                {adventure.id === 'sky' && (
                  <div className="absolute inset-0">
                    {/* Degradê de céu MAIS FORTE */}
                    <div className="absolute inset-0 bg-gradient-to-b from-blue-300/60 via-sky-200/50 to-indigo-200/60" />

                    {/* Nuvens fofas MAIORES e mais opacas */}
                    <motion.div
                      animate={{ x: [0, 15, 0] }}
                      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute top-1 left-1"
                    >
                      <div className="w-16 h-7 bg-white/90 rounded-full shadow-lg" />
                      <div className="absolute top-2 left-3 w-10 h-5 bg-white/85 rounded-full" />
                      <div className="absolute top-1 right-2 w-8 h-5 bg-white/80 rounded-full" />
                    </motion.div>

                    <motion.div
                      animate={{ x: [0, -12, 0] }}
                      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute top-8 right-1"
                    >
                      <div className="w-14 h-6 bg-white/85 rounded-full shadow-lg" />
                      <div className="absolute top-1 left-2 w-8 h-4 bg-white/80 rounded-full" />
                    </motion.div>

                    <div className="absolute bottom-5 left-4">
                      <div className="w-12 h-6 bg-white/75 rounded-full shadow-md" />
                      <div className="absolute top-2 left-3 w-6 h-3 bg-white/70 rounded-full" />
                    </div>

                    {/* Estrelas MAIORES e mais brilhantes */}
                    <motion.div
                      animate={{ opacity: [0.6, 1, 0.6], scale: [1, 1.4, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute top-3 right-4 w-3 h-3 bg-yellow-300 rounded-full shadow-xl"
                    />
                    <motion.div
                      animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.3, 1] }}
                      transition={{ duration: 2.5, repeat: Infinity }}
                      className="absolute top-10 left-8 w-2.5 h-2.5 bg-yellow-200 rounded-full shadow-lg"
                    />
                    <motion.div
                      animate={{ opacity: [0.7, 1, 0.7], scale: [1, 1.2, 1] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="absolute top-4 left-4 w-2 h-2 bg-white rounded-full shadow-lg"
                    />

                    {/* Brilhos MAIORES */}
                    <div className="absolute top-2 right-6 w-8 h-8 bg-yellow-200/70 rounded-full blur-lg" />
                    <div className="absolute top-9 left-5 w-6 h-6 bg-pink-200/60 rounded-full blur-md" />

                    {/* Elementos de vento MAIS VISÍVEIS */}
                    <motion.div
                      animate={{ x: [0, 25, 0], opacity: [0.4, 0.8, 0.4] }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="absolute top-6 left-0 w-12 h-1 bg-white/70 rounded-full"
                      style={{ transform: 'rotate(-10deg)' }}
                    />
                    <motion.div
                      animate={{ x: [0, -20, 0], opacity: [0.5, 0.9, 0.5] }}
                      transition={{ duration: 5, repeat: Infinity }}
                      className="absolute bottom-8 right-1 w-10 h-1 bg-white/60 rounded-full"
                      style={{ transform: 'rotate(15deg)' }}
                    />

                    {/* Arco-íris MAIS DEFINIDO */}
                    <div className="absolute bottom-0 left-1 right-1 h-4 bg-gradient-to-r from-pink-300/70 via-purple-300/70 via-blue-300/70 to-cyan-300/70 rounded-full opacity-80 shadow-md" />
                  </div>
                )}

                {/* 🌳 FLORESTA - Natureza vibrante e MUITO MAIS VISÍVEL */}
                {adventure.id === 'forest' && (
                  <div className="absolute inset-0">
                    {/* Árvores GRANDES e estilizadas */}
                    <div className="absolute bottom-2 left-2">
                      <div className="w-2.5 h-12 bg-amber-700/80 rounded-t shadow-md" />
                      <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-10 bg-green-500/80 rounded-full shadow-lg" />
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-green-600/75 rounded-full" />
                      <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-6 h-7 bg-emerald-500/80 rounded-full" />
                    </div>

                    <div className="absolute bottom-2 right-3">
                      <div className="w-2 h-10 bg-amber-800/70 rounded-t shadow-md" />
                      <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-9 h-9 bg-green-600/75 rounded-full shadow-lg" />
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-7 h-7 bg-green-700/70 rounded-full" />
                    </div>

                    {/* Arbustos MAIORES */}
                    <div className="absolute bottom-1 left-9 w-10 h-6 bg-emerald-400/80 rounded-t-full shadow-md" />
                    <div className="absolute bottom-1 right-10 w-8 h-5 bg-teal-400/75 rounded-t-full shadow-md" />

                    {/* Folhas flutuantes MAIORES */}
                    <motion.div
                      animate={{ y: [0, -4, 0], rotate: [0, 15, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="absolute top-3 left-6 w-4 h-4 bg-emerald-400/90 rounded-full shadow-md"
                    />
                    <motion.div
                      animate={{ y: [0, -5, 0], rotate: [0, -20, 0] }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="absolute top-7 right-4 w-3.5 h-3.5 bg-green-500/85 rounded-full shadow-md"
                    />
                    <div className="absolute top-2 left-10 w-3 h-3 bg-lime-400/80 rounded-full shadow-sm" />

                    {/* Flores coloridas MAIORES */}
                    <div className="absolute bottom-5 left-7">
                      <div className="w-1 h-3 bg-green-600/70" />
                      <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-pink-400 rounded-full shadow-lg" />
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-2 h-2 bg-yellow-300 rounded-full" />
                    </div>

                    <div className="absolute bottom-6 right-7">
                      <div className="w-1 h-3 bg-green-600/70" />
                      <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-purple-400 rounded-full shadow-lg" />
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-2 h-2 bg-yellow-300 rounded-full" />
                    </div>

                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
                      <div className="w-1 h-3 bg-green-600/70" />
                      <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-yellow-400 rounded-full shadow-lg" />
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-2 h-2 bg-orange-300 rounded-full" />
                    </div>

                    {/* Grama texturizada MAIS VISÍVEL */}
                    <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-green-400/70 to-transparent">
                      <div className="absolute bottom-0 left-2 w-1.5 h-3 bg-green-500/80 rounded-t" />
                      <div className="absolute bottom-0 left-6 w-1.5 h-2.5 bg-green-600/75 rounded-t" />
                      <div className="absolute bottom-0 left-10 w-1.5 h-3 bg-emerald-500/80 rounded-t" />
                      <div className="absolute bottom-0 right-4 w-1.5 h-2.5 bg-green-500/75 rounded-t" />
                      <div className="absolute bottom-0 right-8 w-1.5 h-3 bg-teal-500/80 rounded-t" />
                    </div>

                    {/* Plantas pequenas MAIORES */}
                    <div className="absolute bottom-2 left-12 w-3 h-5 bg-teal-500/80 rounded-t-lg shadow-sm" />
                    <div className="absolute bottom-3 right-11 w-3 h-6 bg-emerald-500/75 rounded-t-full shadow-sm" />
                  </div>
                )}

                {/* 🏖️ PRAIA - Litoral vibrante e MUITO MAIS VISÍVEL */}
                {adventure.id === 'beach' && (
                  <div className="absolute inset-0">
                    {/* Céu azul MAIS FORTE */}
                    <div className="absolute top-0 left-0 right-0 h-14 bg-gradient-to-b from-sky-400/60 via-blue-300/50 to-transparent" />

                    {/* Sol GRANDE e brilhante */}
                    <div className="absolute top-2 left-2">
                      <div className="w-8 h-8 bg-yellow-400 rounded-full shadow-xl" />
                      <div className="absolute inset-0 w-8 h-8 bg-yellow-300/70 rounded-full blur-md scale-150" />
                      <div className="absolute inset-0 w-8 h-8 bg-orange-300/50 rounded-full blur-xl scale-200" />
                    </div>

                    {/* Ondas MAIORES e mais definidas */}
                    <motion.div
                      animate={{ x: [0, 8, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute bottom-7 left-0 right-0"
                    >
                      <div className="h-4 bg-blue-400/80 rounded-full shadow-md" />
                      <div className="absolute top-0 left-3 w-6 h-3 bg-white/90 rounded-full" />
                      <div className="absolute top-0 right-5 w-5 h-2.5 bg-white/85 rounded-full" />
                    </motion.div>

                    <motion.div
                      animate={{ x: [0, -7, 0] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute bottom-10 left-0 right-0"
                    >
                      <div className="h-3 bg-cyan-400/70 rounded-full shadow-md" />
                      <div className="absolute top-0 left-5 w-5 h-2 bg-white/80 rounded-full" />
                    </motion.div>

                    <motion.div
                      animate={{ x: [0, 6, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute bottom-12 left-0 right-0"
                    >
                      <div className="h-2.5 bg-blue-300/60 rounded-full shadow-sm" />
                    </motion.div>

                    {/* Areia texturizada MAIS VISÍVEL */}
                    <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-yellow-300/80 to-transparent">
                      <div className="absolute inset-0 opacity-60">
                        <div className="absolute bottom-2 left-4 w-2 h-2 bg-yellow-400 rounded-full" />
                        <div className="absolute bottom-3 left-8 w-2 h-2 bg-amber-400 rounded-full" />
                        <div className="absolute bottom-2 right-5 w-2 h-2 bg-yellow-500 rounded-full" />
                        <div className="absolute bottom-4 right-10 w-2 h-2 bg-yellow-400 rounded-full" />
                      </div>
                    </div>

                    {/* Conchas MAIORES */}
                    <div className="absolute bottom-4 left-5 w-4 h-4 bg-pink-300 rounded-full shadow-lg">
                      <div className="absolute inset-1 border-t-2 border-pink-400/80 rounded-full" />
                    </div>
                    <div className="absolute bottom-5 right-6 w-3.5 h-3.5 bg-purple-300 rounded-full shadow-lg">
                      <div className="absolute inset-1 border-t-2 border-purple-400/80 rounded-full" />
                    </div>
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-3 h-3 bg-coral-300 rounded-full shadow-md" />

                    {/* Coqueiro MAIOR e mais visível */}
                    <div className="absolute top-2 right-2">
                      <div className="w-2.5 h-14 bg-amber-700/80 rounded-t shadow-md" />
                      <div className="absolute -top-2 left-1/2 -translate-x-1/2">
                        <div className="w-8 h-5 bg-green-500/90 rounded-full shadow-lg" />
                        <div className="absolute top-0 -left-2 w-6 h-3 bg-green-600/85 rounded-full rotate-[-30deg]" />
                        <div className="absolute top-0 -right-2 w-6 h-3 bg-green-600/85 rounded-full rotate-[30deg]" />
                      </div>
                      <div className="absolute top-3 left-1/2 -translate-x-1/2 w-3 h-3 bg-yellow-600/70 rounded-full shadow-md" />
                    </div>

                    {/* Estrela do mar MAIOR */}
                    <div className="absolute bottom-5 left-8 w-4 h-4 bg-orange-400/90 rounded-sm rotate-45 shadow-lg" />
                  </div>
                )}

                {/* Conteúdo - PET REDUZIDO E CENTRALIZADO */}
                <div className="relative z-10 flex flex-col items-center justify-center gap-2 h-full">
                  <div className="w-10 h-10 rounded-full bg-white/60 backdrop-blur-sm flex items-center justify-center shadow-lg">
                    <Icon className="w-5 h-5 text-gray-800" />
                  </div>
                  <p className="text-sm font-bold text-gray-900 drop-shadow-sm">{adventure.name}</p>
                  {!isUnlocked && (
                    <p className="text-xs text-gray-700 font-semibold">
                      🔒 {adventure.requiredEnergy}% energia
                    </p>
                  )}
                  {isCurrent && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-2 right-2 w-6 h-6 rounded-full bg-green-500 flex items-center justify-center shadow-lg"
                    >
                      <span className="text-white text-xs font-bold">✓</span>
                    </motion.div>
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
