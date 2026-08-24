import { CheckCircle2, Circle, Trophy, Flag, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export function JourneySection() {
  const steps = [
    { id: 1, label: 'Começou os estudos', status: 'completed' },
    { id: 2, label: 'Primeiras questões', status: 'completed' },
    { id: 3, label: 'Revisão em andamento', status: 'current' },
    { id: 4, label: 'Simulado final', status: 'upcoming' },
  ];

  return (
    <section id="journey-section">
      <div className="mb-2 px-1">
        <h4 className="text-[12px] font-bold text-[#0F172A] uppercase tracking-tight">
          Planejamento
        </h4>
        <p className="text-[11px] text-slate-400 font-medium">
          Sua jornada até a aprovação
        </p>
      </div>

      <motion.div
        id="journey-card"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        whileHover={{ y: -2 }}
        transition={{ type: "spring", stiffness: 350, damping: 24 }}
        className="bg-white rounded-3xl p-5 border border-gray-100/90 shadow-[0_6px_20px_-4px_rgba(0,0,0,0.06),0_2px_6px_rgba(0,0,0,0.04)] hover:shadow-[0_14px_30px_-6px_rgba(0,0,0,0.12)] transition-shadow relative overflow-hidden group"
      >
        {/* Header with percentage */}
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-black text-[#0F172A] font-sans tracking-tight">32%</span>
              <span className="text-[11px] font-semibold text-slate-500">da preparação</span>
            </div>
          </div>
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-orange-50 text-[10px] font-bold text-[#F97316] uppercase tracking-wider border border-orange-100/60 shadow-2xs">
            <Sparkles className="w-3 h-3" />
            <span>Fase 2 de 4</span>
          </div>
        </div>

        {/* Visual Road Timeline Graphic */}
        <div className="my-4">
          <div className="flex items-center justify-between text-[9.5px] font-extrabold uppercase tracking-wider text-slate-400 mb-2">
            <span className="flex items-center gap-1 text-slate-700">
              <Flag className="w-3 h-3 text-[#F97316]" />
              Início
            </span>
            <span className="flex items-center gap-1 text-[#0F172A] font-black">
              <Trophy className="w-3.5 h-3.5 text-amber-500" />
              Prova Teórica
            </span>
          </div>

          {/* Timeline Bar with Nodes */}
          <div className="relative flex items-center justify-between py-1">
            {/* Background Line */}
            <div className="absolute left-0 right-0 h-1.5 bg-slate-100 rounded-full" />
            
            {/* Active Progress Line (32% - reaches step 3) */}
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: '58%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-0 h-1.5 bg-gradient-to-r from-orange-500 to-[#F97316] rounded-full shadow-[0_0_8px_rgba(249,115,22,0.5)]" 
            />

            {/* Nodes along the bar */}
            <div className="relative z-10 w-5.5 h-5.5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xs">
              <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
            </div>

            <div className="relative z-10 w-5.5 h-5.5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xs">
              <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
            </div>

            <div className="relative z-10 w-6.5 h-6.5 rounded-full bg-[#F97316] text-white ring-4 ring-orange-100 flex items-center justify-center shadow-sm">
              <div className="w-2 h-2 rounded-full bg-white animate-ping" />
            </div>

            <div className="relative z-10 w-5.5 h-5.5 rounded-full bg-slate-100 border border-slate-300 text-slate-400 flex items-center justify-center">
              <Circle className="w-2.5 h-2.5" />
            </div>
          </div>
        </div>

        {/* Milestones list */}
        <div className="space-y-2 pt-1">
          {steps.map((step) => (
            <div key={step.id} className="flex items-center gap-2.5 text-[12px]">
              {step.status === 'completed' && (
                <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3 h-3" />
                </div>
              )}
              {step.status === 'current' && (
                <div className="w-4 h-4 rounded-full bg-orange-100 text-[#F97316] flex items-center justify-center shrink-0">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
                </div>
              )}
              {step.status === 'upcoming' && (
                <div className="w-4 h-4 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center shrink-0">
                  <Circle className="w-2 h-2" />
                </div>
              )}
              <span
                className={`font-medium ${
                  step.status === 'current'
                    ? 'text-[#0F172A] font-bold'
                    : step.status === 'completed'
                    ? 'text-slate-700'
                    : 'text-slate-400'
                }`}
              >
                {step.label}
              </span>
              {step.status === 'current' && (
                <span className="ml-auto text-[9px] font-bold text-[#F97316] bg-orange-50 px-2 py-0.5 rounded-full uppercase tracking-wider border border-orange-100/60">
                  Em andamento
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Bottom encouragement text */}
        <div className="mt-3.5 pt-3 border-t border-gray-100 text-center">
          <p className="text-[11px] font-medium text-slate-600">
            Você já avançou bastante. <span className="text-[#F97316] font-bold">Continue seguindo o plano.</span>
          </p>
        </div>
      </motion.div>
    </section>
  );
}
