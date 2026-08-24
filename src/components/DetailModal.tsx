import { X, CheckCircle2, AlertCircle, ArrowRight, BookOpen, Award, Sparkles, Clock, Target, BarChart2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TargetLogo } from './TargetLogo';

export interface ModalData {
  type: 'subject' | 'simulado' | 'metric' | 'tool' | 'motivation' | 'plan';
  title: string;
  subtitle?: string;
  description?: string;
  badge?: string;
  stats?: { label: string; value: string }[];
  actionLabel?: string;
}

interface DetailModalProps {
  data: ModalData | null;
  onClose: () => void;
  onConfirm?: () => void;
}

export function DetailModal({ data, onClose, onConfirm }: DetailModalProps) {
  if (!data) return null;

  return (
    <AnimatePresence>
      {data && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop with dark soft blur and deep shadow */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-md"
          />

          {/* Modal Card with deep realistic drop shadow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 24 }}
            transition={{ type: 'spring', damping: 26, stiffness: 320 }}
            className="relative z-10 w-full max-w-[360px] bg-white rounded-3xl p-6 shadow-[0_25px_80px_rgba(0,0,0,0.5),0_10px_30px_rgba(0,0,0,0.25)] border border-slate-100 overflow-hidden"
          >
            {/* Ambient subtle glow inside modal top */}
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#F97316]/10 rounded-full blur-2xl pointer-events-none" />

            {/* Header with 3D logo & Close button */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 relative z-10">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 flex items-center justify-center">
                  <TargetLogo className="w-full h-full drop-shadow-[0_2px_6px_rgba(249,115,22,0.35)]" />
                </div>
                <div>
                  <span className="text-[10px] font-black text-[#F97316] uppercase tracking-wider block">
                    {data.badge || 'CNH 2026'}
                  </span>
                  <span className="text-[12px] font-bold text-slate-900 block leading-tight">
                    Plano Aprovação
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

            {/* Body Content */}
            <div className="py-4 space-y-3 relative z-10">
              <h3 className="text-[19px] font-extrabold text-[#0F172A] tracking-tight leading-snug">
                {data.title}
              </h3>

              {data.subtitle && (
                <p className="text-[13px] font-semibold text-[#F97316]">
                  {data.subtitle}
                </p>
              )}

              {data.description && (
                <p className="text-[12.5px] text-slate-600 leading-relaxed">
                  {data.description}
                </p>
              )}

              {/* Stats Row if available */}
              {data.stats && (
                <div className="grid grid-cols-2 gap-2 pt-2">
                  {data.stats.map((s, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-center">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight block">
                        {s.label}
                      </span>
                      <span className="text-[15px] font-black text-[#0F172A] font-sans">
                        {s.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="pt-3 border-t border-slate-100 flex gap-2.5 relative z-10">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={onClose}
                className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-700 font-bold text-[12px] uppercase tracking-wider hover:bg-slate-50 transition-colors"
              >
                Fechar
              </motion.button>
              
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  onConfirm?.();
                  onClose();
                }}
                className="flex-1 py-3 rounded-xl bg-[#F97316] text-white font-bold text-[12px] uppercase tracking-wider hover:bg-orange-600 transition-colors flex items-center justify-center gap-1.5 shadow-[0_4px_14px_rgba(249,115,22,0.35)]"
              >
                <span>{data.actionLabel || 'Avançar'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
