import { FileQuestion, Award, Zap, FileText, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

interface QuickAccessGridProps {
  onSelect?: (title: string) => void;
}

export function QuickAccessGrid({ onSelect }: QuickAccessGridProps) {
  const items = [
    {
      id: 'questoes',
      tag: 'QUESTÕES',
      title: 'Questões Direcionadas',
      description: 'Pratique os principais conteúdos',
      icon: FileQuestion,
      highlighted: false,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      badge: '48 feitas',
    },
    {
      id: 'simulado',
      tag: 'SIMULADO',
      title: 'Simulado CNH',
      description: '30 questões cronometradas',
      icon: Award,
      highlighted: true,
      color: 'text-[#F97316]',
      bg: 'bg-orange-50',
      badge: '30 questões',
    },
    {
      id: 'revisao',
      tag: 'REVISÃO RÁPIDA',
      title: 'Revisão Rápida',
      description: 'Revise antes da prova',
      icon: Zap,
      highlighted: false,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
      badge: 'Flashcards',
    },
    {
      id: 'resumos',
      tag: 'RESUMOS',
      title: 'Resumos Objetivos',
      description: 'Conteúdo direto ao ponto',
      icon: FileText,
      highlighted: false,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      badge: 'PDFs & Mapas',
    },
  ];

  return (
    <section id="quick-access-section">
      <div className="mb-2 px-1 flex items-center justify-between">
        <div>
          <h4 className="text-[12px] font-bold text-[#0F172A] uppercase tracking-tight">
            Ferramentas de Estudo
          </h4>
          <p className="text-[11px] text-slate-400 font-medium">
            Acessos rápidos para praticar
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {items.map((item, index) => {
          const IconComp = item.icon;
          return (
            <motion.div
              key={item.id}
              id={`quick-access-${item.id}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 360, damping: 22, delay: index * 0.04 }}
              onClick={() => onSelect?.(item.title)}
              className={`rounded-2xl p-4 border transition-shadow cursor-pointer flex flex-col justify-between relative overflow-hidden group ${
                item.highlighted
                  ? 'bg-white border-[#F97316]/50 shadow-[0_6px_22px_-4px_rgba(249,115,22,0.15),0_2px_6px_rgba(0,0,0,0.04)] hover:shadow-[0_14px_32px_-6px_rgba(249,115,22,0.25)] ring-1 ring-[#F97316]/30'
                  : 'bg-white border-gray-100 shadow-[0_4px_16px_-4px_rgba(0,0,0,0.06),0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_28px_-6px_rgba(0,0,0,0.12)]'
              }`}
            >
              {item.highlighted && (
                <div className="absolute top-0 right-0">
                  <span className="bg-[#F97316] text-white text-[8.5px] font-black uppercase px-2.5 py-0.5 rounded-bl-lg tracking-wider shadow-2xs">
                    Destaque
                  </span>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-9 h-9 rounded-xl ${item.bg} flex items-center justify-center ${item.color} shadow-2xs group-hover:scale-110 transition-transform`}>
                    <IconComp className="w-4.5 h-4.5 stroke-[2.2]" />
                  </div>
                  {!item.highlighted && (
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tight bg-slate-50 px-1.5 py-0.5 rounded-md">
                      {item.badge}
                    </span>
                  )}
                </div>

                <span className="text-[9px] font-bold tracking-wider uppercase text-slate-400 block">
                  {item.tag}
                </span>
                <h3 className="text-[13.5px] font-extrabold text-[#0F172A] mt-0.5 leading-snug tracking-tight">
                  {item.title}
                </h3>
                <p className="text-[10.5px] text-slate-500 mt-1 leading-tight font-medium">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 mt-2 border-t border-gray-50 flex items-center justify-between">
                <span className={`text-[10.5px] font-extrabold uppercase tracking-wider ${item.highlighted ? 'text-[#F97316]' : 'text-slate-600 group-hover:text-[#F97316]'}`}>
                  Acessar
                </span>
                <ChevronRight className={`w-3.5 h-3.5 ${item.highlighted ? 'text-[#F97316]' : 'text-slate-400 group-hover:text-[#F97316]'} group-hover:translate-x-0.5 transition-transform`} />
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
