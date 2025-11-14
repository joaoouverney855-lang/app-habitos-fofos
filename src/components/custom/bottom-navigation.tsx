"use client";

import { motion } from "framer-motion";
import { Home, CheckSquare, ShoppingBag, Users, Heart, Lock } from "lucide-react";

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  color: string;
  isPremium?: boolean;
}

interface BottomNavigationProps {
  activeTab?: string;
  onTabChange?: (tabId: string) => void;
}

export function BottomNavigation({ activeTab = 'inicio', onTabChange }: BottomNavigationProps) {
  const navItems: NavItem[] = [
    {
      id: 'inicio',
      label: 'Início',
      icon: <Home className="w-6 h-6" />,
      color: '#FFB6C1', // Rosa pastel
      isPremium: false,
    },
    {
      id: 'tarefas',
      label: 'Tarefas',
      icon: <CheckSquare className="w-6 h-6" />,
      color: '#B4E7CE', // Verde menta pastel
      isPremium: true,
    },
    {
      id: 'loja',
      label: 'Loja',
      icon: <ShoppingBag className="w-6 h-6" />,
      color: '#FFD4A3', // Pêssego pastel
      isPremium: false,
    },
    {
      id: 'amigos',
      label: 'Amigos',
      icon: <Users className="w-6 h-6" />,
      color: '#C7CEEA', // Lavanda pastel
      isPremium: true,
    },
    {
      id: 'perfil',
      label: 'Perfil',
      icon: <Heart className="w-6 h-6" />,
      color: '#FFE4E1', // Rosa claro pastel
      isPremium: false,
    },
  ];

  const handleTabClick = (tabId: string, isPremium?: boolean) => {
    // Se for premium, abre a tela de compra (loja)
    if (isPremium) {
      if (onTabChange) {
        onTabChange('loja');
      }
      return;
    }
    
    if (onTabChange) {
      onTabChange(tabId);
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 pb-safe">
      {/* Container da navegação */}
      <div className="max-w-4xl mx-auto px-4 pb-4">
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="bg-white/70 backdrop-blur-xl rounded-[32px] shadow-2xl border border-white/40 p-3"
        >
          <div className="flex items-center justify-around gap-2">
            {navItems.map((item, index) => {
              const isActive = activeTab === item.id;
              const isPremium = item.isPremium;
              
              return (
                <motion.button
                  key={item.id}
                  onClick={() => handleTabClick(item.id, isPremium)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative flex flex-col items-center gap-1 p-3 rounded-[20px] transition-all duration-300 cursor-pointer`}
                  style={{
                    backgroundColor: isActive && !isPremium ? `${item.color}40` : 'transparent',
                    opacity: isPremium ? 0.5 : 1,
                  }}
                >
                  {/* Overlay Premium */}
                  {isPremium && (
                    <div className="absolute inset-0 flex items-center justify-center z-10">
                      <div className="absolute inset-0 bg-gray-200/60 backdrop-blur-[2px] rounded-[20px]" />
                      <Lock className="w-4 h-4 text-gray-500 relative z-20" />
                    </div>
                  )}

                  {/* Ícone */}
                  <motion.div
                    animate={{
                      scale: isActive && !isPremium ? 1.15 : 1,
                      rotate: isActive && !isPremium ? [0, -10, 10, 0] : 0,
                    }}
                    transition={{
                      scale: { duration: 0.3 },
                      rotate: { duration: 0.5 },
                    }}
                    className="relative"
                    style={{
                      color: isActive && !isPremium ? item.color : '#9CA3AF',
                    }}
                  >
                    {item.icon}
                    
                    {/* Brilho quando ativo */}
                    {isActive && !isPremium && (
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1.5, opacity: 0 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          repeatDelay: 0.5,
                        }}
                        className="absolute inset-0 rounded-full"
                        style={{
                          backgroundColor: item.color,
                          filter: 'blur(8px)',
                        }}
                      />
                    )}
                  </motion.div>

                  {/* Label */}
                  <motion.span
                    animate={{
                      opacity: isActive && !isPremium ? 1 : 0.6,
                      fontWeight: isActive && !isPremium ? 600 : 400,
                    }}
                    className="text-xs whitespace-nowrap"
                    style={{
                      color: isActive && !isPremium ? item.color : '#6B7280',
                    }}
                  >
                    {item.label}
                  </motion.span>

                  {/* Indicador de ativo */}
                  {isActive && !isPremium && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full"
                      style={{
                        backgroundColor: item.color,
                        boxShadow: `0 0 12px ${item.color}`,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
