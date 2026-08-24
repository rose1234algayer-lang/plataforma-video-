import { Home, BookOpen, Target, BarChart2 } from 'lucide-react';

interface BottomNavigationProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

export function BottomNavigation({ activeTab = 'inicio', onTabChange }: BottomNavigationProps) {
  const tabs = [
    { id: 'inicio', label: 'Início', icon: Home },
    { id: 'estudos', label: 'Estudos', icon: BookOpen },
    { id: 'simulado', label: 'Simulado', icon: Target },
    { id: 'progresso', label: 'Progresso', icon: BarChart2 },
  ];

  return (
    <nav
      id="bottom-navigation-bar"
      aria-label="Navegação Principal"
      className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-100 shadow-[0_-2px_10px_rgba(0,0,0,0.03)] pb-safe"
    >
      <div className="max-w-[412px] mx-auto flex items-center justify-around px-4 py-2.5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              id={`nav-tab-${tab.id}`}
              type="button"
              onClick={() => onTabChange?.(tab.id)}
              className={`flex flex-col items-center justify-center py-1 px-3 transition-all relative ${
                isActive ? 'text-[#F97316] font-bold' : 'text-slate-400 hover:text-slate-600 font-medium'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] absolute -bottom-1 left-1/2 -translate-x-1/2" />
                )}
              </div>
              <span className="text-[10px] mt-1 leading-tight tracking-tight font-sans">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
