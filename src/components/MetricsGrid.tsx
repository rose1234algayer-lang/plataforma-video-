import { Target, CheckCircle2, Clock, Flame } from 'lucide-react';
import { motion } from 'motion/react';

interface MetricsGridProps {
  onItemClick?: (id: string) => void;
}

export function MetricsGrid({ onItemClick }: MetricsGridProps) {
  const metrics = [
    {
      id: 'questions',
      icon: Target,
      iconColor: 'text-[#F97316]',
      iconBg: 'bg-orange-50',
      value: '48',
      label: 'Questões respondidas',
      emoji: '🎯',
    },
    {
      id: 'accuracy',
      icon: CheckCircle2,
      iconColor: 'text-emerald-600',
      iconBg: 'bg-green-50',
      value: '78%',
      label: 'Taxa de acerto',
      emoji: '✅',
    },
    {
      id: 'time',
      icon: Clock,
      iconColor: 'text-blue-600',
      iconBg: 'bg-blue-50',
      value: '2h 35',
      label: 'Tempo estudado',
      emoji: '⏱️',
    },
    {
      id: 'streak',
      icon: Flame,
      iconColor: 'text-red-500',
      iconBg: 'bg-red-50',
      value: '3 dias',
      label: 'Sequência atual',
      emoji: '🔥',
    },
  ];

  return (
    <section id="metrics-section">
      <div className="grid grid-cols-2 gap-3">
        {metrics.map((item, index) => {
          return (
            <motion.div
              key={item.id}
              id={`metric-card-${item.id}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 380, damping: 22, delay: 0.05 + index * 0.04 }}
              onClick={() => onItemClick?.(item.id)}
              className="bg-white p-4 rounded-2xl shadow-[0_4px_16px_-4px_rgba(0,0,0,0.06),0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_28px_-6px_rgba(0,0,0,0.12)] border border-gray-100/90 flex flex-col gap-1.5 transition-shadow cursor-pointer relative overflow-hidden group"
            >
              <div className="flex items-center justify-between">
                <div className={`w-8.5 h-8.5 ${item.iconBg} rounded-xl flex items-center justify-center text-[16px] shadow-2xs group-hover:scale-110 transition-transform`}>
                  <span>{item.emoji}</span>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-slate-200 group-hover:bg-[#F97316] transition-colors" />
              </div>
              
              <span className="text-2xl font-black text-[#0F172A] leading-tight font-sans tracking-tight pt-0.5">
                {item.value}
              </span>
              <span className="text-[10.5px] text-slate-500 font-bold uppercase tracking-tight leading-tight">
                {item.label}
              </span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
