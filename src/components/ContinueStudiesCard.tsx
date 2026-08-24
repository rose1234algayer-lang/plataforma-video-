import { BookOpen, ArrowRight, ShieldCheck, Calendar } from 'lucide-react';
import { motion } from 'motion/react';

interface ContinueStudiesCardProps {
  onContinue?: () => void;
}

export function ContinueStudiesCard({ onContinue }: ContinueStudiesCardProps) {
  return (
    <section id="continue-studies-section">
      <motion.div
        id="continue-study-card"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.985 }}
        transition={{ type: "spring", stiffness: 350, damping: 24 }}
        onClick={onContinue}
        className="bg-white border border-gray-100/90 rounded-3xl p-5 shadow-[0_6px_20px_-4px_rgba(0,0,0,0.06),0_2px_6px_rgba(0,0,0,0.04)] hover:shadow-[0_14px_30px_-6px_rgba(0,0,0,0.12)] transition-shadow cursor-pointer relative overflow-hidden group"
      >
        <div className="flex justify-between items-start mb-4">
          <div>
            <h4 className="text-[14px] font-bold text-[#0F172A] uppercase tracking-tight">
              Continue seus estudos
            </h4>
            <p className="text-[11px] text-slate-400 font-medium mt-0.5">
              Dia 3 de 7 • 43% concluído
            </p>
          </div>
          <div className="w-9 h-9 rounded-xl bg-orange-50 flex items-center justify-center text-xl shadow-2xs group-hover:rotate-6 transition-transform">
            📚
          </div>
        </div>

        {/* Bento Sub-card with left orange border */}
        <div className="bg-[#F8F9FA] rounded-2xl p-3.5 mb-4 border-l-[3.5px] border-[#F97316] border-y border-r border-slate-100 shadow-2xs">
          <span className="text-[10.5px] font-black text-[#F97316] uppercase block mb-0.5 tracking-wider">
            Matéria Atual
          </span>
          <p className="text-[15px] font-extrabold text-[#0F172A] tracking-tight">
            Direção Defensiva
          </p>
          {/* Progress bar */}
          <div className="h-2 w-full bg-slate-200/80 rounded-full overflow-hidden mt-2 p-0.5">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '43%' }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="h-full bg-gradient-to-r from-orange-500 to-[#F97316] rounded-full shadow-[0_0_8px_rgba(249,115,22,0.4)]"
            />
          </div>
        </div>

        <motion.button
          id="continue-study-btn"
          type="button"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-[#0F172A] text-white py-3.5 rounded-xl text-[12px] font-bold uppercase tracking-widest hover:bg-[#1E293B] transition-colors flex items-center justify-center gap-2 shadow-[0_4px_12px_rgba(15,23,42,0.15)] cursor-pointer"
        >
          <span>Continuar</span>
          <ArrowRight className="w-4 h-4 stroke-[2.5]" />
        </motion.button>
      </motion.div>
    </section>
  );
}
