import { X, Shield, BookOpen, Award, FileText, CheckCircle2, User, Sparkles, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TargetLogo } from './TargetLogo';

interface MenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectAction?: (name: string) => void;
}

export function MenuDrawer({ isOpen, onClose, onSelectAction }: MenuDrawerProps) {
  const handleItemClick = (label: string) => {
    onSelectAction?.(label);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop with soft dark blur and shadow */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm"
          />

          {/* Drawer Sheet with enhanced deep shadow behind modal */}
          <motion.div
            initial={{ x: '100%', opacity: 0.8 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0.8 }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-[320px] bg-white shadow-[0_20px_70px_rgba(0,0,0,0.45),0_0_40px_rgba(0,0,0,0.2)] p-5 flex flex-col justify-between border-l border-slate-100/60"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 flex items-center justify-center">
                    <TargetLogo className="w-full h-full drop-shadow-[0_2px_6px_rgba(249,115,22,0.35)]" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-[14px] text-slate-900 leading-tight">
                      Plano Aprovação
                    </h3>
                    <span className="text-[11px] font-bold text-[#F97316] uppercase tracking-wider">
                      CNH 2026
                    </span>
                  </div>
                </div>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  onClick={onClose}
                  className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </motion.button>
              </div>

              {/* Student Profile card with subtle elevation */}
              <motion.div 
                whileHover={{ scale: 1.01 }}
                className="my-4 p-3.5 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100/60 border border-slate-200/70 flex items-center gap-3 shadow-xs"
              >
                <div className="w-10 h-10 rounded-full bg-[#0F172A] text-white flex items-center justify-center shadow-xs">
                  <User className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-900 block">Aluno CNH 2026</span>
                  <span className="text-[11px] font-semibold text-emerald-600 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Acesso Ativo & Sincronizado
                  </span>
                </div>
              </motion.div>

              {/* Navigation links */}
              <div className="space-y-1.5 mt-4">
                <div className="px-2 py-1 text-[10px] font-black uppercase tracking-wider text-slate-400">
                  Navegação Rápida
                </div>
                
                {[
                  { icon: BookOpen, label: 'Plano de Estudos', desc: 'Cronograma 7 Dias' },
                  { icon: Award, label: 'Simulados Oficiais', desc: 'Banco 30 questões' },
                  { icon: FileText, label: 'Resumos & Mapas Mentais', desc: 'PDFs e Esquemas' },
                  { icon: Shield, label: 'Garantia de Aprovação', desc: 'Metodologia DETRAN' },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.button
                      key={item.label}
                      type="button"
                      whileHover={{ x: 3, backgroundColor: 'rgba(249, 115, 22, 0.08)' }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.15 }}
                      onClick={() => handleItemClick(item.label)}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-slate-700 hover:text-[#F97316] text-sm font-semibold transition-colors text-left group cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-orange-50 group-hover:bg-orange-100 flex items-center justify-center text-[#F97316] transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="block text-[13px] font-bold text-slate-900 group-hover:text-[#F97316]">
                            {item.label}
                          </span>
                          <span className="block text-[10px] text-slate-400 font-medium">
                            {item.desc}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-[#F97316] group-hover:translate-x-0.5 transition-transform" />
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Footer in drawer */}
            <div className="pt-4 border-t border-slate-100">
              <div className="p-3.5 rounded-2xl bg-gradient-to-r from-orange-50 to-amber-50/50 border border-orange-200/70 text-center shadow-xs">
                <Sparkles className="w-4 h-4 text-[#F97316] mx-auto mb-1" />
                <span className="text-[11px] font-bold text-slate-800 block">
                  Metodologia Acelerada 2026
                </span>
                <span className="text-[10px] text-slate-500 font-medium">
                  Focado 100% nas questões do DETRAN
                </span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

