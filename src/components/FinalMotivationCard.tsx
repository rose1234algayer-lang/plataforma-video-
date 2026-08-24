import { Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface FinalMotivationCardProps {
  onContinue?: () => void;
}

export function FinalMotivationCard({ onContinue }: FinalMotivationCardProps) {
  return (
    <section id="final-motivation-section" className="pt-1 pb-4">
      <motion.div
        id="final-motivation-card"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        whileHover={{ y: -3 }}
        transition={{ type: "spring", stiffness: 350, damping: 24 }}
        className="bg-[#0F172A] rounded-3xl p-6 text-white text-center shadow-[0_16px_40px_-6px_rgba(15,23,42,0.35),0_4px_16px_rgba(15,23,42,0.18)] relative overflow-hidden group"
      >
        <div className="absolute top-0 right-0 w-36 h-36 bg-white/5 rounded-full pointer-events-none group-hover:scale-110 transition-transform duration-500" />
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-48 h-48 bg-[#F97316]/15 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 10 }}
            className="w-12 h-12 rounded-2xl bg-[#F97316]/20 text-[#F97316] flex items-center justify-center mx-auto mb-3 shadow-inner"
          >
            <Sparkles className="w-6 h-6" />
          </motion.div>

          <h3 className="text-[17.5px] font-extrabold uppercase tracking-tight text-white leading-snug max-w-[280px] mx-auto font-sans">
            Sua aprovação começa com preparação.
          </h3>

          <p className="text-[12.5px] text-white/75 mt-1.5 max-w-[260px] mx-auto leading-relaxed font-medium">
            Continue seguindo seu plano e evolua um pouco todos os dias.
          </p>

          <div className="mt-5">
            <motion.button
              id="final-continue-btn"
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={onContinue}
              className="w-full py-3.5 px-6 rounded-xl bg-[#F97316] hover:bg-orange-600 text-white font-extrabold text-[12px] uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_6px_20px_rgba(249,115,22,0.4)] transition-colors cursor-pointer"
            >
              <span>Continuar Estudando</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </motion.button>
          </div>

          <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-white/60 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Conteúdo 100% atualizado CNH 2026</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
