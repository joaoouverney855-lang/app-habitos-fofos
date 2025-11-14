"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, Sparkles, AlertCircle } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // Animação do macaquinho
  const [monkeyMood, setMonkeyMood] = useState<"neutral" | "happy" | "sad" | "waving">("neutral");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isLogin) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) {
          setError("Email ou senha incorretos");
          setMonkeyMood("sad");
          // Tremida no formulário
          setTimeout(() => setMonkeyMood("neutral"), 2000);
        } else {
          setSuccess(true);
          setMonkeyMood("waving");
          setTimeout(() => router.push("/"), 1500);
        }
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
        });

        if (error) {
          setError(error.message);
          setMonkeyMood("sad");
          setTimeout(() => setMonkeyMood("neutral"), 2000);
        } else {
          setSuccess(true);
          setMonkeyMood("happy");
          setTimeout(() => router.push("/"), 1500);
        }
      }
    } catch (err) {
      setError("Algo deu errado. Tente novamente.");
      setMonkeyMood("sad");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/`,
        },
      });

      if (error) {
        setError("Erro ao conectar com Google");
        setMonkeyMood("sad");
      }
    } catch (err) {
      setError("Algo deu errado. Tente novamente.");
      setMonkeyMood("sad");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-pink-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Card Principal */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 relative overflow-hidden">
          {/* Decoração de fundo */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-200/30 to-pink-200/30 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-yellow-200/30 to-orange-200/30 rounded-full blur-3xl" />

          <div className="relative z-10">
            {/* Mascote Motivinho */}
            <motion.div
              animate={{
                scale: monkeyMood === "waving" ? [1, 1.1, 1] : 1,
                rotate: monkeyMood === "waving" ? [0, -10, 10, -10, 0] : 0,
              }}
              transition={{ duration: 0.6 }}
              className="flex justify-center mb-6"
            >
              <MonkeyAvatar mood={monkeyMood} />
            </motion.div>

            {/* Título */}
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent mb-2">
                {isLogin ? "Bem-vindo de volta!" : "Vamos começar!"}
              </h1>
              <p className="text-gray-600">
                {isLogin ? "Que bom te ver novamente 🧡" : "Crie sua conta e comece sua jornada ✨"}
              </p>
            </div>

            {/* Formulário */}
            <motion.form
              onSubmit={handleSubmit}
              animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
              transition={{ duration: 0.4 }}
              className="space-y-4"
            >
              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  E-mail
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none transition-all"
                    placeholder="seu@email.com"
                    required
                  />
                </div>
              </div>

              {/* Senha */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Senha
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none transition-all"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              {/* Mensagem de Erro */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm"
                  >
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{error}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Mensagem de Sucesso */}
              <AnimatePresence>
                {success && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-xl text-green-600 text-sm"
                  >
                    <Sparkles className="w-4 h-4 flex-shrink-0" />
                    <span>Sucesso! Redirecionando... ✨</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Botão Entrar/Criar Conta */}
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white font-bold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Carregando..." : isLogin ? "Entrar" : "Criar conta"}
              </motion.button>

              {/* Divisor */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500">ou</span>
                </div>
              </div>

              {/* Botão Google */}
              <motion.button
                type="button"
                onClick={handleGoogleLogin}
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-white border-2 border-gray-200 text-gray-700 font-medium py-3 rounded-xl shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Entrar com Google
              </motion.button>
            </motion.form>

            {/* Toggle Login/Cadastro */}
            <div className="mt-6 text-center">
              <button
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError("");
                  setMonkeyMood("neutral");
                }}
                className="text-sm text-gray-600 hover:text-orange-600 transition-colors"
              >
                {isLogin ? (
                  <>
                    Não tem uma conta?{" "}
                    <span className="font-bold text-orange-600">Criar conta</span>
                  </>
                ) : (
                  <>
                    Já tem uma conta?{" "}
                    <span className="font-bold text-orange-600">Entrar</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center text-sm text-gray-500 mt-6"
        >
          Seu companheiro de bem-estar está te esperando 🐒💛
        </motion.p>
      </motion.div>
    </div>
  );
}

// Componente do Macaquinho Motivinho
function MonkeyAvatar({ mood }: { mood: "neutral" | "happy" | "sad" | "waving" }) {
  return (
    <div className="relative w-32 h-32">
      {/* Corpo */}
      <motion.div
        animate={{
          y: mood === "waving" ? [0, -5, 0] : 0,
        }}
        transition={{ duration: 0.5, repeat: mood === "waving" ? 3 : 0 }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="relative">
          {/* Cabeça */}
          <div className="w-24 h-24 bg-gradient-to-br from-amber-700 to-amber-800 rounded-full relative shadow-lg">
            {/* Orelhas */}
            <div className="absolute -left-4 top-4 w-8 h-10 bg-gradient-to-br from-amber-600 to-amber-700 rounded-full" />
            <div className="absolute -right-4 top-4 w-8 h-10 bg-gradient-to-br from-amber-600 to-amber-700 rounded-full" />

            {/* Rosto */}
            <div className="absolute inset-x-4 bottom-2 top-8 bg-gradient-to-br from-amber-200 to-amber-300 rounded-full">
              {/* Olhos */}
              <div className="absolute top-4 left-3 flex gap-3">
                <motion.div
                  animate={{
                    scaleY: mood === "sad" ? 0.6 : 1,
                  }}
                  className="w-3 h-4 bg-gray-900 rounded-full"
                >
                  {mood === "happy" && (
                    <div className="w-1.5 h-1.5 bg-white rounded-full mt-1 ml-0.5" />
                  )}
                </motion.div>
                <motion.div
                  animate={{
                    scaleY: mood === "sad" ? 0.6 : 1,
                  }}
                  className="w-3 h-4 bg-gray-900 rounded-full"
                >
                  {mood === "happy" && (
                    <div className="w-1.5 h-1.5 bg-white rounded-full mt-1 ml-0.5" />
                  )}
                </motion.div>
              </div>

              {/* Nariz */}
              <div className="absolute top-8 left-1/2 -translate-x-1/2 w-2 h-2 bg-amber-900 rounded-full" />

              {/* Boca */}
              <motion.div
                animate={{
                  scaleY: mood === "sad" ? -1 : 1,
                }}
                className="absolute top-10 left-1/2 -translate-x-1/2 w-6 h-3 border-b-2 border-amber-900 rounded-full"
              />

              {/* Bochechas */}
              {(mood === "happy" || mood === "waving") && (
                <>
                  <div className="absolute top-8 left-0 w-3 h-2 bg-pink-300 rounded-full opacity-60" />
                  <div className="absolute top-8 right-0 w-3 h-2 bg-pink-300 rounded-full opacity-60" />
                </>
              )}
            </div>

            {/* Mão acenando */}
            {mood === "waving" && (
              <motion.div
                animate={{
                  rotate: [0, 20, -20, 20, 0],
                }}
                transition={{ duration: 0.5, repeat: 3 }}
                className="absolute -right-8 top-8 w-6 h-6 bg-gradient-to-br from-amber-700 to-amber-800 rounded-full"
              />
            )}
          </div>

          {/* Cauda */}
          <motion.div
            animate={{
              rotate: mood === "happy" || mood === "waving" ? [0, 10, 0] : 0,
            }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="absolute -right-6 top-12 w-12 h-3 bg-gradient-to-r from-amber-700 to-amber-600 rounded-full origin-left"
            style={{ transform: "rotate(-30deg)" }}
          />
        </div>
      </motion.div>

      {/* Brilho de sucesso */}
      {mood === "waving" && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1.5, opacity: [0, 1, 0] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-br from-yellow-300/30 to-orange-300/30 rounded-full blur-xl"
        />
      )}
    </div>
  );
}
