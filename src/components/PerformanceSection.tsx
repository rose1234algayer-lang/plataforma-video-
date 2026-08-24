import { BarChart3, Star } from 'lucide-react';
import { motion } from 'motion/react';

export function PerformanceSection() {
  const subjects = [
    {
      id: 'legis',
      name: 'Legislação de Trânsito',
      percentage: 82,
      isTop: true,
      questionsCount: '18/22 certas',
    },
    {
      id: 'sinal',
      name: 'Sinalização',
      percentage: 74,
      isTop: false,
      questionsCount: '11/15 certas',
    },
    {
      id: 'dir_def',
      name: 'Direção Defensiva',
      percentage: 68,
      isTop: false,
      questionsCount: '15/22 certas',
    },
    {
      id: 'prim_soc',
      name: 'Primeiros Socorros',
      percentage: 55,
      isTop: false,
      questionsCount: '6/11 certas',
    },
    {
      id: 'mecanica',
      name: 'Mecânica Básica',
      percentage: 40,
      isTop: false,
      questionsCount: '4/10 certas',
    },
  ];

  return (
    <section id="performance-section">
      <div className="mb-2 px-1 flex items-center justify-between">
        <div>
          <h4 className="text-[12px] font-bold text-[#0F172A] uppercase tracking-tight">
            Diagnóstico
          </h4>
          <p className="text-[11px] text-slate-400 font-medium">
            Seu Desempenho por Matéria
          </p>
        </div>
        <div className="flex items-center gap-1 text-[10px] font-bold text-slate-500 bg-white px-2 py-0.5 rounded-full border border-gray-100 shadow-xs">
          <BarChart3 className="w-3 h-3 text-[#F97316]" />
          <span>Média: 78%</span>
        </div>
      </div>

      <motion.div
        id="performance-card"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        whileHover={{ y: -2 }}
        transition={{ type: "spring", stiffness: 350, damping: 24 }}
        className="bg-white rounded-3xl p-5 border border-gray-100/90 shadow-[0_6px_20px_-4px_rgba(0,0,0,0.06),0_2px_6px_rgba(0,0,0,0.04)] hover:shadow-[0_14px_30px_-6px_rgba(0,0,0,0.12)] transition-shadow space-y-3.5 group"
      >
        {subjects.map((item, index) => (
          <div key={item.id} className="space-y-1.5">
            <div className="flex items-center justify-between text-[12px] font-semibold">
              <div className="flex items-center gap-1.5">
                <span className="text-[#0F172A] font-extrabold">{item.name}</span>
                {item.isTop && (
                  <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[9px] font-black bg-emerald-50 text-emerald-700 border border-emerald-100/60 shadow-2xs">
                    <Star className="w-2.5 h-2.5 fill-emerald-500 text-emerald-500" />
                    Melhor
                  </span>
                )}
              </div>
              <span className={`font-sans font-black text-[12.5px] ${item.isTop ? 'text-emerald-600' : 'text-[#0F172A]'}`}>
                {item.percentage}%
              </span>
            </div>

            {/* Horizontal Bar */}
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden p-0.5">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${item.percentage}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.05 * index, ease: [0.16, 1, 0.3, 1] }}
                className={`h-full rounded-full ${
                  item.isTop
                    ? 'bg-gradient-to-r from-emerald-400 to-emerald-600 shadow-[0_0_8px_rgba(16,185,129,0.3)]'
                    : item.percentage >= 70
                    ? 'bg-gradient-to-r from-orange-400 to-[#F97316] shadow-[0_0_8px_rgba(249,115,22,0.3)]'
                    : item.percentage >= 50
                    ? 'bg-gradient-to-r from-amber-400 to-amber-500'
                    : 'bg-slate-300'
                }`}
              />
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
