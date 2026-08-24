import { Target, ArrowRight, AlertCircle, Compass } from 'lucide-react';
import { motion } from 'motion/react';

interface RecommendedCardProps {
  onReview?: () => void;
}

export function RecommendedCard({ onReview }: RecommendedCardProps) {
  return (
    <section id="recommended-section">
      <motion.div
        id="recommended-card"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.985 }}
        transition={{ type: "spring", stiffness: 350, damping: 24 }}
        onClick={onReview}
        className="bg-[#0F172A] rounded-3xl p-5 text-white shadow-[0_12px_32px_-6px_rgba(15,23,42,0.3),0_4px_12px_rgba(15,23,42,0.15)] relative overflow-hidden cursor-pointer group transition-all"
      >
        <div className="absolute top-0 right-0 w-28 h-28 bg-white/5 rounded-full pointer-events-none group-hover:scale-110 transition-transform duration-500" />
        <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-[#F97316]/15 rounded-full blur-xl pointer-events-none" />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10.5px] font-black text-[#F97316] uppercase tracking-wider bg-orange-500/10 px-2 py-0.5 rounded-md border border-orange-500/20">
              Recomendado para você
            </span>
            <span className="text-lg group-hover:scale-110 transition-transform">⚠️</span>
          </div>

          <h3 className="text-[16.5px] font-extrabold text-white tracking-tight leading-snug">
            Reforce Sinalização
          </h3>

          <p className="text-[12px] text-white/75 mt-1 leading-relaxed font-medium">
            Essa é uma das matérias que você mais errou recentemente.
          </p>

          {/* Action CTA */}
          <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
            <span className="text-[11px] text-white/60 font-semibold">
              15 questões focadas
            </span>
            <motion.button
              id="recommended-cta-btn"
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              className="px-3.5 py-1.5 rounded-xl bg-[#F97316] hover:bg-orange-600 text-white font-extrabold text-[11px] uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-[0_3px_10px_rgba(249,115,22,0.4)] cursor-pointer"
            >
              <span>Revisar Agora</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
