import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Greeting } from './components/Greeting';
import { MainProgressCard } from './components/MainProgressCard';
import { MetricsGrid } from './components/MetricsGrid';
import { ContinueStudiesCard } from './components/ContinueStudiesCard';
import { QuickAccessGrid } from './components/QuickAccessGrid';
import { JourneySection } from './components/JourneySection';
import { PerformanceSection } from './components/PerformanceSection';
import { RecommendedCard } from './components/RecommendedCard';
import { LastSimuladoCard } from './components/LastSimuladoCard';
import { SubjectsGrid } from './components/SubjectsGrid';
import { FinalMotivationCard } from './components/FinalMotivationCard';
import { BottomNavigation } from './components/BottomNavigation';
import { MenuDrawer } from './components/MenuDrawer';
import { InteractiveToast } from './components/InteractiveToast';
import { DetailModal, ModalData } from './components/DetailModal';

export default function App() {
  const [activeTab, setActiveTab] = useState('inicio');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [modalData, setModalData] = useState<ModalData | null>(null);

  // Auto clear toast after 2.5s
  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => {
      setToastMessage(null);
    }, 2500);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  return (
    <div className="min-h-screen bg-[#E5E7EB] flex items-center justify-center p-0 sm:py-6 selection:bg-[#F97316] selection:text-white font-sans">
      {/* Mobile App Bento Viewport Container */}
      <main
        id="app-container"
        className="w-full max-w-[412px] min-h-screen sm:min-h-[844px] bg-[#F8F9FA] sm:rounded-[38px] sm:shadow-[0_25px_60px_rgba(0,0,0,0.18),0_10px_20px_rgba(0,0,0,0.08)] sm:border-[8px] sm:border-[#1A1A1A] text-[#0F172A] relative flex flex-col overflow-x-hidden pb-28 transition-all"
      >
        {/* Top App Header */}
        <Header onMenuClick={() => setIsMenuOpen(true)} />

        {/* Bento Content Space */}
        <div className="p-4 space-y-4">
          {/* 1. Greeting */}
          <Greeting />

          {/* 2. Main Bento Hero Card (32%) */}
          <MainProgressCard 
            onActionClick={() => {
              setModalData({
                type: 'plan',
                badge: 'META 2026',
                title: 'Plano Estratégico CNH',
                subtitle: 'Cronograma acelerado de 7 dias',
                description: 'Você está no Dia 3 do seu plano diário. Faltam apenas 4 dias de treinamento focado para garantir 100% de confiança na prova teórica do DETRAN.',
                stats: [
                  { label: 'Avanço Geral', value: '32%' },
                  { label: 'Previsão Prova', value: '7 dias' },
                  { label: 'Meta de Acertos', value: '85%+' },
                  { label: 'Status', value: 'No Prazo' },
                ],
                actionLabel: 'Continuar Cronograma',
              });
            }} 
          />

          {/* 3. Metrics Bento 2x2 Grid (48 questões, 78% acerto, 2h 35m, 3 dias) */}
          <MetricsGrid 
            onItemClick={(id) => {
              const modalConfigs: Record<string, ModalData> = {
                questions: {
                  type: 'metric',
                  badge: 'QUESTÕES',
                  title: 'Questões Praticadas',
                  subtitle: '48 questões resolvidas até agora',
                  description: 'Você respondeu 48 questões de fixação com foco nos temas que mais caem na prova teórica do DETRAN 2026.',
                  stats: [
                    { label: 'Resolvidas', value: '48' },
                    { label: 'Acertos', value: '38' },
                    { label: 'Erros', value: '10' },
                    { label: 'Aproveitamento', value: '78%' },
                  ],
                  actionLabel: 'Resolver Mais 10 Questões',
                },
                accuracy: {
                  type: 'metric',
                  badge: 'DESEMPENHO',
                  title: 'Taxa de Acerto Geral',
                  subtitle: '78% de precisão acumulada',
                  description: 'Sua média atual está 8% acima do índice mínimo de aprovação exigido pelo DETRAN (70%). Mantenha o ritmo!',
                  stats: [
                    { label: 'Sua Média', value: '78%' },
                    { label: 'Mínimo DETRAN', value: '70%' },
                    { label: 'Margem Segura', value: '+8%' },
                    { label: 'Consistência', value: 'Alta' },
                  ],
                  actionLabel: 'Reforçar Pontos Fracos',
                },
                time: {
                  type: 'metric',
                  badge: 'PRODUTIVIDADE',
                  title: 'Tempo de Estudo',
                  subtitle: '2h 35m de dedicação focada',
                  description: 'Método de estudo rápido em micro-doses diárias de 20 minutos com retenção máxima de conteúdo.',
                  stats: [
                    { label: 'Total Acumulado', value: '2h 35m' },
                    { label: 'Média Diária', value: '25 min' },
                    { label: 'Sessões', value: '6' },
                    { label: 'Foco Estimado', value: '94%' },
                  ],
                  actionLabel: 'Iniciar Nova Sessão de 15m',
                },
                streak: {
                  type: 'metric',
                  badge: 'CONSTÂNCIA',
                  title: 'Sequência Imbatível',
                  subtitle: '3 dias consecutivos estudando',
                  description: 'A consistência diária ativa a memória de longo prazo para que você não tenha brancos no dia da prova.',
                  stats: [
                    { label: 'Sequência Atual', value: '3 Dias 🔥' },
                    { label: 'Recorde Pessoal', value: '5 Dias' },
                    { label: 'Bônus de Foco', value: '+15%' },
                    { label: 'Meta Semanal', value: '7/7' },
                  ],
                  actionLabel: 'Garantir Sequência de Hoje',
                },
              };
              if (modalConfigs[id]) {
                setModalData(modalConfigs[id]);
              } else {
                showToast('Métrica selecionada');
              }
            }} 
          />

          {/* 4. Continue Studies Bento Card (Dia 3 de 7, 43%, Direção Defensiva) */}
          <ContinueStudiesCard 
            onContinue={() => {
              setModalData({
                type: 'subject',
                badge: 'MÓDULO ATUAL',
                title: 'Direção Defensiva',
                subtitle: 'Dia 3 de 7 • 43% concluído',
                description: 'Aprenda regras de distância de segurança, condições adversas, aquaplanagem e prevenção de acidentes.',
                stats: [
                  { label: 'Progresso', value: '43%' },
                  { label: 'Questões Restantes', value: '12' },
                  { label: 'Tempo Estimado', value: '8 min' },
                  { label: 'Dificuldade', value: 'Média' },
                ],
                actionLabel: 'Continuar Módulo Agora',
              });
            }} 
          />

          {/* 5. Quick Access Grid (Questões, Simulado CNH, Revisão Rápida, Resumos) */}
          <QuickAccessGrid 
            onSelect={(title) => {
              if (title.includes('Simulado')) {
                setModalData({
                  type: 'simulado',
                  badge: 'SIMULADO OFICIAL',
                  title: 'Simulado CNH 2026',
                  subtitle: '30 questões com cronômetro oficial',
                  description: 'Simulação idêntica à prova real do DETRAN. 50 minutos de tempo limite, pontuação instantânea e gabarito comentado.',
                  stats: [
                    { label: 'Questões', value: '30' },
                    { label: 'Tempo Limite', value: '50 min' },
                    { label: 'Mínimo Aprovação', value: '21 acertos' },
                    { label: 'Formato', value: 'DETRAN 2026' },
                  ],
                  actionLabel: 'Começar Simulado Agora',
                });
              } else if (title.includes('Revisão')) {
                setModalData({
                  type: 'tool',
                  badge: 'FLASHCARDS',
                  title: 'Revisão Rápida Express',
                  subtitle: 'Fixação de placas e pegadinhas',
                  description: 'Cartões interativos rápidos para você memorizar as placas e regras que mais costumam gerar dúvidas.',
                  stats: [
                    { label: 'Cards Disponíveis', value: '65' },
                    { label: 'Tempo por Card', value: '15s' },
                    { label: 'Foco', value: 'Pegadinhas' },
                    { label: 'Retenção', value: '98%' },
                  ],
                  actionLabel: 'Iniciar Flashcards',
                });
              } else if (title.includes('Resumos')) {
                setModalData({
                  type: 'tool',
                  badge: 'MATERIAL PDF',
                  title: 'Resumos Direto ao Ponto',
                  subtitle: 'Mapas mentais e esquemas visuais',
                  description: 'Acesse os resumos em tópicos sintetizados de cada disciplina da CNH para leitura em qualquer momento.',
                  stats: [
                    { label: 'Disciplinas', value: '5' },
                    { label: 'Mapas Mentais', value: '12' },
                    { label: 'Formato', value: 'Mobile PDF' },
                    { label: 'Atualização', value: '2026' },
                  ],
                  actionLabel: 'Abrir Resumos em PDF',
                });
              } else {
                setModalData({
                  type: 'tool',
                  badge: 'QUESTÕES DIRECIONADAS',
                  title: 'Banco de Questões',
                  subtitle: 'Filtre por matéria e dificuldade',
                  description: 'Treine questões selecionadas especificamente pelos assuntos com maior incidência nas provas mais recentes.',
                  stats: [
                    { label: 'Banco Total', value: '450+' },
                    { label: 'Comentadas', value: '100%' },
                    { label: 'Filtros', value: 'Por Matéria' },
                    { label: 'Nível', value: 'Adaptativo' },
                  ],
                  actionLabel: 'Praticar Questões',
                });
              }
            }} 
          />

          {/* 6. Journey Section (32% da preparação, Início -> Prova, Milestones) */}
          <JourneySection />

          {/* 7. Performance By Subject (Legislação 82%, Sinalização 74%, etc.) */}
          <PerformanceSection />

          {/* 8. Recommended For You Bento Card (Reforce Sinalização) */}
          <RecommendedCard 
            onReview={() => {
              setModalData({
                type: 'subject',
                badge: 'RECOMENDAÇÃO INTELIGENTE',
                title: 'Reforço de Sinalização',
                subtitle: '15 questões prioritárias',
                description: 'Identificamos que seu rendimento em placas de advertência e regulamentação precisa de reforço para garantir nota máxima.',
                stats: [
                  { label: 'Questões Selecionadas', value: '15' },
                  { label: 'Tempo Sugerido', value: '10 min' },
                  { label: 'Impacto na Média', value: '+12%' },
                  { label: 'Prioridade', value: 'Alta' },
                ],
                actionLabel: 'Revisar Sinalização Agora',
              });
            }} 
          />

          {/* 9. Last Simulado (24 / 30, 80% acertos, Bom Resultado) */}
          <LastSimuladoCard 
            onViewResult={() => {
              setModalData({
                type: 'simulado',
                badge: 'GABARITO DETALHADO',
                title: 'Simulado Geral #04',
                subtitle: 'Resultado: 24 / 30 (Aprovado)',
                description: 'Parabéns! Seu aproveitamento de 80% supera a nota de corte do DETRAN. Veja os comentários de cada questão que errou.',
                stats: [
                  { label: 'Acertos', value: '24 (80%)' },
                  { label: 'Erros', value: '6 (20%)' },
                  { label: 'Tempo Usado', value: '23 min' },
                  { label: 'Status', value: 'Aprovado' },
                ],
                actionLabel: 'Ver Correção Comentada',
              });
            }} 
          />

          {/* 10. Study By Subject Bento Grid (6 subjects) */}
          <SubjectsGrid 
            onSelectSubject={(name) => {
              setModalData({
                type: 'subject',
                badge: 'MATÉRIA ESPECÍFICA',
                title: name,
                subtitle: 'Módulo completo com teoria e testes',
                description: `Aprofunde seus conhecimentos em ${name} com aulas objetivas, resumos esquematizados e simulados segmentados.`,
                stats: [
                  { label: 'Aulas em Vídeo', value: '4' },
                  { label: 'Questões', value: '45' },
                  { label: 'Duração Total', value: '35 min' },
                  { label: 'Nível', value: 'Essencial' },
                ],
                actionLabel: `Estudar ${name}`,
              });
            }} 
          />

          {/* 11. Final Motivational Bento CTA Card */}
          <FinalMotivationCard 
            onContinue={() => {
              setModalData({
                type: 'motivation',
                badge: 'APROVAÇÃO GARANTIDA',
                title: 'Sua CNH em 2026',
                subtitle: 'Método testado e aprovado',
                description: 'Milhares de alunos já conquistaram a primeira habilitação estudando poucos minutos ao dia com este método direcionado.',
                stats: [
                  { label: 'Taxa de Aprovação', value: '96.4%' },
                  { label: 'Alunos Aprovados', value: '14.8k' },
                  { label: 'Atualização', value: '2026' },
                  { label: 'Garantia', value: 'Total' },
                ],
                actionLabel: 'Continuar Meus Estudos',
              });
            }} 
          />
        </div>

        {/* Fixed Bottom Navigation (Início, Estudos, Simulado, Progresso) */}
        <BottomNavigation 
          activeTab={activeTab} 
          onTabChange={(tab) => {
            setActiveTab(tab);
            const tabNames: Record<string, string> = {
              inicio: 'Início',
              estudos: 'Módulos de Estudos',
              simulado: 'Banco de Simulados',
              progresso: 'Relatório de Progresso',
            };
            showToast(`Aba: ${tabNames[tab] || tab}`);
          }} 
        />

        {/* Side Menu Drawer */}
        <MenuDrawer 
          isOpen={isMenuOpen} 
          onClose={() => setIsMenuOpen(false)} 
        />

        {/* Floating Quick Action Toast for Demo Interactions */}
        <InteractiveToast 
          message={toastMessage} 
          onClear={() => setToastMessage(null)} 
        />

        {/* Interactive Detail Modal with Spring Physics & Deep Shadow */}
        <DetailModal
          data={modalData}
          onClose={() => setModalData(null)}
          onConfirm={() => {
            const title = modalData?.title || 'Ação';
            setModalData(null);
            showToast(`Iniciando: ${title}`);
          }}
        />
      </main>
    </div>
  );
}
