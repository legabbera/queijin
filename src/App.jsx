import React, { useState } from 'react';
import { QueijinProvider, useQueijin } from './context/QueijinContext';
import DemoBar from './components/DemoBar';
import Navbar from './components/Navbar';
import BottomTabBar from './components/BottomTabBar';
import CartDrawer from './components/CartDrawer';

// Páginas do Cliente
import HomePage from './pages/customer/HomePage';
import LojaPage from './pages/customer/LojaPage';
import CalendarioPage from './pages/customer/CalendarioPage';
import FidelidadePage from './pages/customer/FidelidadePage';
import BeneficiosPage from './pages/customer/BeneficiosPage';

// Páginas da Gestão (Backoffice)
import AdminLayout from './pages/admin/AdminLayout';
import DashboardTab from './pages/admin/DashboardTab';
import PagamentosTab from './pages/admin/PagamentosTab';
import ProdutosTab from './pages/admin/ProdutosTab';
import CrmTab from './pages/admin/CrmTab';
import CanvasStudioTab from './pages/admin/CanvasStudioTab';
import RotasTab from './pages/admin/RotasTab';

function AppContent() {
  const { modoVisao, abaAtiva } = useQueijin();
  const [abaAdmin, setAbaAdmin] = useState('dashboard');

  if (modoVisao === 'gestao') {
    return (
      <div className="min-h-screen bg-[#FDF8EE] flex flex-col font-sans">
        <DemoBar />
        <AdminLayout abaAdmin={abaAdmin} setAbaAdmin={setAbaAdmin}>
          {abaAdmin === 'dashboard' && <DashboardTab />}
          {abaAdmin === 'pagamentos' && <PagamentosTab />}
          {abaAdmin === 'produtos' && <ProdutosTab />}
          {abaAdmin === 'crm' && <CrmTab />}
          {abaAdmin === 'canvas' && <CanvasStudioTab />}
          {abaAdmin === 'rotas' && <RotasTab />}
        </AdminLayout>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDF8EE] text-[#451A03] flex flex-col font-sans">
      <DemoBar />
      <Navbar />

      <main className="flex-1">
        {abaAtiva === 'home' && <HomePage />}
        {abaAtiva === 'loja' && <LojaPage />}
        {abaAtiva === 'calendario' && <CalendarioPage />}
        {abaAtiva === 'fidelidade' && <FidelidadePage />}
        {abaAtiva === 'beneficios' && <BeneficiosPage />}
      </main>

      <CartDrawer />
      <BottomTabBar />

      {/* Footer Artesanal */}
      <footer className="bg-fazenda-dark text-creme-100 py-12 border-t border-amber-300/20 mb-16 lg:mb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-3 md:col-span-2">
              <div className="flex items-center gap-2">
                <img 
                  src="/logo-queijin.png" 
                  alt="Queijin Logo" 
                  className="w-10 h-10 rounded-full object-contain shadow-sm" 
                />
                <span className="font-editorial text-2xl font-extrabold text-white">
                  Queijin
                </span>
              </div>
              <p className="text-xs text-creme-200 max-w-sm leading-relaxed">
                Plataforma PWA de Reserva por Bairro & Gestão Móvel. Conectamos os melhores mestres queijeiros de Minas Gerais à mesa dos bairros com entrega na unidade móvel e delivery local.
              </p>
              <p className="text-[11px] text-queijo font-medium">
                📍 Atendendo semanalmente Tijuca, Copacabana, Leblon, Barra e Botafogo.
              </p>
            </div>

            <div className="space-y-2 text-xs">
              <h4 className="font-editorial text-sm font-bold text-white uppercase tracking-wider">
                Navegação
              </h4>
              <ul className="space-y-1.5 text-creme-200">
                <li><a href="#/home" className="hover:text-queijo">Início</a></li>
                <li><a href="#/loja" className="hover:text-queijo">Cardápio do Lote</a></li>
                <li><a href="#/calendario" className="hover:text-queijo">Calendário de Paradas</a></li>
                <li><a href="#/fidelidade" className="hover:text-queijo">Cartão Fidelidade 10 Selos</a></li>
                <li><a href="#/beneficios" className="hover:text-queijo">Por que Queijo Artesanal?</a></li>
              </ul>
            </div>

            <div className="space-y-2 text-xs">
              <h4 className="font-editorial text-sm font-bold text-white uppercase tracking-wider">
                Contato & Atendimento
              </h4>
              <p className="text-creme-200 text-xs">
                Pedidos, reservas de condomínios e suporte:
              </p>
              <p className="text-queijo font-bold text-sm">
                WhatsApp: (21) 97443-6415
              </p>
              <p className="text-[11px] text-creme-200/70 pt-2">
                Horário da van: 07h30 às 13h30 (conforme escala do dia).
              </p>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-creme-200/70 gap-2">
            <p>© {new Date().getFullYear()} Queijin — Todos os direitos reservados. Feito com amor mineiro.</p>
            <p className="flex items-center gap-1">
              <span>Tecnologia PWA</span> • <span>Vite + React</span>
            </p>
          </div>

          <div className="mt-5 border-t border-white/10 pt-4 text-center text-xs text-creme-200/70">
            Desenvolvido por:{" "}
            <a
              href="https://intelligence-ia.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-creme-100 underline-offset-4 transition hover:text-queijo hover:underline"
            >
              © 2026 intelligencIA. Todos os direitos reservados.
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <QueijinProvider>
      <AppContent />
    </QueijinProvider>
  );
}
