/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { CheckCircle2, Mail, GraduationCap, ArrowRight, ShieldCheck, LockIcon } from "lucide-react";

export default function App() {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900 selection:bg-blue-100 pb-12">
      {/* Top Banner */}
      <div className="bg-[#0066FF] text-white py-3 px-4 text-center text-sm font-medium sticky top-0 z-50 shadow-md">
        <div className="max-w-4xl mx-auto flex items-center justify-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>Sua compra foi processada com sucesso!</span>
        </div>
      </div>

      <main className="max-w-2xl mx-auto px-4 pt-12 md:pt-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Main Card */}
          <section id="confirmation-card" className="bg-white rounded-3xl shadow-xl shadow-slate-200/60 overflow-hidden border border-slate-100">
            <div className="relative h-48 md:h-56 overflow-hidden bg-gradient-to-br from-blue-500 to-indigo-600">
              <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="bg-white/20 backdrop-blur-md p-4 rounded-full mb-4"
                >
                  <CheckCircle2 className="w-12 h-12 text-white" />
                </motion.div>
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Obrigada pela confiança!</h1>
              </div>
            </div>

            <div className="p-8 md:p-12 space-y-8">
              <motion.div variants={itemVariants} className="text-center space-y-4">
                <p className="text-lg text-slate-600 leading-relaxed max-w-md mx-auto">
                  Seu acesso aos materiais da <span className="font-bold text-blue-600">Profª Carla Mendes</span> já está disponível para você.
                </p>
              </motion.div>

              {/* Next Steps */}
              <div className="space-y-6 pt-4">
                <div className="grid gap-4">
                  <motion.div
                    variants={itemVariants}
                    className="flex items-start gap-5 p-5 rounded-2xl bg-slate-50 border border-slate-100 transition-all duration-300"
                  >
                    <div className="bg-white shadow-sm p-3 rounded-xl text-blue-600">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 mb-1">Verifique seu e-mail</h3>
                      <p className="text-sm text-slate-500 leading-relaxed">
                        Enviamos os dados de acesso para o e-mail cadastrado na compra. Verifique também sua pasta de spam.
                      </p>
                    </div>
                  </motion.div>

                  <motion.div
                    variants={itemVariants}
                    className="flex items-start gap-5 p-5 rounded-2xl bg-slate-50 border border-slate-100 transition-all duration-300"
                  >
                    <div className="bg-white shadow-sm p-3 rounded-xl text-green-600">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 mb-1">Acesso Imediato</h3>
                      <p className="text-sm text-slate-500 leading-relaxed">
                        Utilize seu e-mail e a senha enviada para fazer login na nossa plataforma de alunos.
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </section>

          {/* Footer Security */}
          <footer className="text-center space-y-6 pt-8">
            <div className="flex items-center justify-center gap-2 opacity-50 grayscale">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-black italic"> L </div>
              <span className="text-xs font-bold uppercase tracking-widest text-slate-900">Lowify</span>
            </div>

            <p className="text-slate-400 text-xs">
              2026 Lowify. Todos os direitos reservados.
            </p>

            <div className="flex items-center justify-center gap-6">
              <div className="flex items-center gap-1.5 text-slate-400 text-[10px] font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5 text-green-500" />
                Compra 100% segura
              </div>
              <div className="flex items-center gap-1.5 text-slate-400 text-[10px] font-bold uppercase tracking-wider">
                <LockIcon className="w-3.5 h-3.5 text-blue-500" />
                Site protegido
              </div>
            </div>
          </footer>
        </motion.div>
      </main>
    </div>
  );
}
