import { Menu, Bell } from 'lucide-react';
import { motion } from 'motion/react';
import { TargetLogo } from './TargetLogo';

interface HeaderProps {
  onMenuClick?: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  return (
    <header 
      id="app-header" 
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md px-5 py-3 flex items-center justify-between border-b border-gray-100/90 shrink-0 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.06)] transition-all"
    >
      <div className="flex items-center gap-3">
        {/* Brand 3D Target Logo with 100% transparent background & spring motion */}
        <motion.div 
          whileHover={{ scale: 1.08, rotate: 4 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
          className="relative w-9 h-9 flex items-center justify-center cursor-pointer select-none"
        >
          <TargetLogo className="w-full h-full drop-shadow-[0_3px_8px_rgba(249,115,22,0.35)]" />
        </motion.div>

        <div>
          <h1 className="text-[14.5px] font-extrabold text-[#0F172A] leading-tight tracking-tight flex items-center gap-1.5 font-sans">
            <span>Plano Aprovação</span>
          </h1>
          <p className="text-[10px] font-black text-[#F97316] tracking-wider uppercase leading-none mt-0.5">
            CNH 2026
          </p>
        </div>
      </div>

      {/* Right Action Icons with high quality hover & click feedback */}
      <div className="flex items-center gap-1.5">
        <motion.button 
          id="notification-btn"
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
          className="w-8.5 h-8.5 rounded-full flex items-center justify-center text-slate-500 hover:text-[#0F172A] hover:bg-slate-100/80 active:bg-slate-200/80 transition-colors relative cursor-pointer"
          aria-label="Notificações"
        >
          <Bell className="w-4 h-4" />
          <span className="w-2 h-2 rounded-full bg-[#F97316] absolute top-1.5 right-1.5 ring-2 ring-white animate-pulse" />
        </motion.button>
        
        <motion.button 
          id="main-menu-btn"
          type="button"
          onClick={onMenuClick}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
          className="w-8.5 h-8.5 rounded-full flex items-center justify-center text-[#0F172A] hover:bg-slate-100/80 active:bg-slate-200/80 transition-colors cursor-pointer"
          aria-label="Abrir Menu"
        >
          <Menu className="w-5 h-5 stroke-[2.2]" />
        </motion.button>
      </div>
    </header>
  );
}

