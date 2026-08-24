import { Target, Sparkles, TrendingUp, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface MainProgressCardProps {
  onActionClick?: () => void;
}

export function MainProgressCard({ onActionClick }: MainProgressCardProps) {
  return (
    <section id="main-progress-section">
      <motion.div
        id="main-progress-card"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.985 }}
        transition={{ type: "spring", stiffness: 350, damping: 24 }}
        onClick={onActionClick}
        className="bg-[#0F172A] rounded-3xl p-6 shadow-[0_16px_36px_-6px_rgba(15,23,42,0.3),0_4px_14px_rgba(15,23,42,0.15)] relative overflow-hidden text-white cursor-pointer group transition-all"
      >
        {/* Subtle decorative bento circle & glow */}
        <div className="absolute top-[-10px] right-[-10px] w-28 h-28 bg-white/5 rounded-full pointer-events-none group-hover:scale-110 transition-transform duration-500" />
        <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-[#F97316]/15 rounded-full blur-xl pointer-events-none group-hover:bg-[#F97316]/25 transition-colors duration-500" />

        <div className="relative z-10">
          {/* Header Tag */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-xs text-[10px] font-extrabold text-white/90 tracking-widest uppercase">
              <Sparkles className="w-3 h-3 text-[#F97316]" />
              <span>Sua Preparação</span>
            </div>
            <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded-full border border-emerald-500/20">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Meta: 100%</span>
            </div>
          </div>

          {/* Big Number and Label */}
          <div className="flex items-end gap-3 mb-4">
            <span className="text-5xl font-black text-white leading-none font-sans tracking-tight">
              32%
            </span>
            <span className="text-[13px] text-white/80 pb-1 font-medium">
              da preparação concluída
            </span>
          </div>

          {/* Orange Progress Bar */}
          <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden mb-4 p-0.5 relative">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '32%' }}
              transition={{ duration: 1.0, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="h-full bg-gradient-to-r from-orange-500 via-[#F97316] to-amber-400 rounded-full shadow-[0_0_12px_rgba(249,115,22,0.8)] relative"
            >
              <div className="absolute inset-0 bg-white/20 rounded-full animate-pulse" />
            </motion.div>
          </div>

          {/* Bottom encouragement text */}
          <div className="pt-2 border-t border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-[#F97316]/20 flex items-center justify-center text-[#F97316]">
                <Target className="w-3 h-3" />
              </div>
              <p className="text-[12px] text-white/80 font-medium">
                Continue avançando. <span className="text-white font-semibold">Você está no caminho certo!</span>
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-white/40 group-hover:text-white group-hover:translate-x-1 transition-all" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
