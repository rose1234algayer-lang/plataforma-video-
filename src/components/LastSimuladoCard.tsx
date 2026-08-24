import { Check, X, Clock, ArrowRight, Award, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface LastSimuladoCardProps {
  onViewResult?: () => void;
}

export function LastSimuladoCard({ onViewResult }: LastSimuladoCardProps) {
  return (
    <section id="last-simulado-section">
      <div className="mb-2 px-1 flex items-center justify-between">
        <div>
          <h4 className="text-[12px] font-bold text-[#0F172A] uppercase tracking-tight">
            Avaliação Prática
          </h4>
          <p className="text-[11px] text-slate-400 font-medium">
            Último Simulado Realizado
          </p>
        </div>
      </div>

      <motion.div
        id="last-simulado-card"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.985 }}
        transition={{ type: "spring", stiffness: 350, damping: 24 }}
        onClick={onViewResult}
        className="bg-white rounded-3xl p-5 border border-gray-100/90 shadow-[0_6px_20px_-4px_rgba(0,0,0,0.06),0_2px_6px_rgba(0,0,0,0.04)] hover:shadow-[0_14px_30px_-6px_rgba(0,0,0,0.12)] cursor-pointer transition-shadow relative overflow-hidden group"
      >
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Simulado Geral #04
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[9px] font-bold tracking-wide uppercase border border-emerald-100">
                <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600" />
                Aprovado
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <h3 className="text-3xl font-black text-[#0F172A] font-sans tracking-tight">
                24 <span className="text-lg font-bold text-slate-400">/ 30</span>
              </h3>
              <span className="text-[12px] font-extrabold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100/60 shadow-2xs">
                80% acertos
              </span>
            </div>
            <p className="text-[11px] font-medium text-slate-400 mt-1">
              Mínimo DETRAN: 21 acertos (70%)
            </p>
          </div>

          <div className="w-10 h-10 rounded-2xl bg-orange-50 flex items-center justify-center text-[#F97316] shrink-0 shadow-2xs group-hover:scale-110 transition-transform">
            <Award className="w-5 h-5 stroke-[2.2]" />
          </div>
        </div>

        {/* 3 Metrics Badges */}
        <div className="grid grid-cols-3 gap-2 mt-4 pt-3.5 border-t border-gray-100">
          <div className="flex items-center gap-1.5 p-2 rounded-xl bg-emerald-50 border border-emerald-100/60">
            <div className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[9px] shrink-0 font-bold">
              <Check className="w-2.5 h-2.5 stroke-[3]" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-emerald-800 leading-none block">24</span>
              <span className="text-[9px] font-medium text-emerald-600">acertos</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 p-2 rounded-xl bg-rose-50 border border-rose-100/60">
            <div className="w-4 h-4 rounded-full bg-rose-500 text-white flex items-center justify-center text-[9px] shrink-0 font-bold">
              <X className="w-2.5 h-2.5 stroke-[3]" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-rose-800 leading-none block">6</span>
              <span className="text-[9px] font-medium text-rose-600">erros</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 border border-slate-200/60">
            <div className="w-4 h-4 rounded-full bg-slate-700 text-white flex items-center justify-center text-[9px] shrink-0 font-bold">
              <Clock className="w-2.5 h-2.5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-800 leading-none block">23 min</span>
              <span className="text-[9px] font-medium text-slate-500">tempo</span>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-3 pt-2 flex items-center justify-end">
          <span
            id="view-simulado-result-btn"
            className="text-[11px] font-extrabold text-[#F97316] group-hover:text-orange-600 flex items-center gap-1 py-1 uppercase tracking-wider transition-colors"
          >
            <span>Ver Gabarito Completo</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </motion.div>
    </section>
  );
}
