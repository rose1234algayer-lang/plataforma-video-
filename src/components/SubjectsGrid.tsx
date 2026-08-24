import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface SubjectsGridProps {
  onSelectSubject?: (name: string) => void;
}

export function SubjectsGrid({ onSelectSubject }: SubjectsGridProps) {
  const subjects = [
    { id: 'sinalizacao', name: 'Sinalização', icon: '🚦', questions: '45 questões' },
    { id: 'legislacao', name: 'Legislação', icon: '📘', questions: '60 questões' },
    { id: 'direcao_defensiva', name: 'Direção Defensiva', icon: '🛡️', questions: '50 questões' },
    { id: 'primeiros_socorros', name: 'Primeiros Socorros', icon: '⛑️', questions: '35 questões' },
    { id: 'meio_ambiente', name: 'Meio Ambiente', icon: '🌱', questions: '30 questões' },
    { id: 'mecanica_basica', name: 'Mecânica Básica', icon: '🔧', questions: '30 questões' },
  ];

  return (
    <section id="subjects-section">
      <div className="mb-2 px-1">
        <h4 className="text-[12px] font-bold text-[#0F172A] uppercase tracking-tight">
          Conteúdo Completo
        </h4>
        <p className="text-[11px] text-slate-400 font-medium">
          Estudar por Matéria
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {subjects.map((item, index) => (
          <motion.div
            key={item.id}
            id={`subject-card-${item.id}`}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 22, delay: index * 0.03 }}
            onClick={() => onSelectSubject?.(item.name)}
            className="bg-white rounded-2xl p-4 border border-gray-100/90 shadow-[0_4px_16px_-4px_rgba(0,0,0,0.06),0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_28px_-6px_rgba(0,0,0,0.12)] hover:border-[#F97316]/50 transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">{item.icon}</div>
              <h3 className="text-[13.5px] font-extrabold text-[#0F172A] leading-tight tracking-tight">
                {item.name}
              </h3>
              <p className="text-[10.5px] text-slate-400 mt-0.5 font-semibold">
                {item.questions}
              </p>
            </div>

            <div className="pt-2.5 mt-2 border-t border-gray-50 flex items-center justify-between text-[#F97316] font-extrabold text-[11px] uppercase tracking-wider">
              <span>Estudar</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5] group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
