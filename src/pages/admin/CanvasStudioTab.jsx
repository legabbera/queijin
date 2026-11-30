import React, { useState, useRef, useEffect } from 'react';
import { useQueijin } from '../../context/QueijinContext';
import QRCode from 'qrcode';
import { 
  Palette, 
  Download, 
  Share2, 
  Sparkles, 
  QrCode, 
  Check, 
  RefreshCw,
  MessageCircle,
  MapPin
} from 'lucide-react';

export default function CanvasStudioTab() {
  const { bairros, produtos, fidelidadeConfig } = useQueijin();
  const canvasRef = useRef(null);

  // Estados dos Controles do Card
  const [bairroNome, setBairroNome] = useState('Tijuca (Praça Saens Peña)');
  const [dataHora, setDataHora] = useState('Quarta-feira • 08h às 13h');
  const [tituloCard, setTituloCard] = useState('QUEIJOS FRESCOS DA CANASTRA CHEGANDO!');
  const [comboDestaque, setComboDestaque] = useState('Combo Canastra Real + Doce de Leite Puro');
  const [precoCombo, setPrecoCombo] = useState('R$ 98,00');
  const [chamadaCTA, setChamadaCTA] = useState('Aponte a câmera no QR Code para reservar seu lote!');
  const [telefoneWhats, setTelefoneWhats] = useState('(21) 97443-6415');
  const [temaCor, setTemaCor] = useState('ouro'); // 'ouro', 'fazenda', 'pasto'

  const [gerando, setGerando] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState('');

  // Gerar QR Code
  useEffect(() => {
    const gerarQR = async () => {
      try {
        const linkReserva = `https://queijin.app.br/#/loja?bairro=${encodeURIComponent(bairroNome)}`;
        const url = await QRCode.toDataURL(linkReserva, {
          width: 280,
          margin: 1,
          color: {
            dark: '#451A03',
            light: '#FFFFFF'
          }
        });
        setQrDataUrl(url);
      } catch (err) {
        console.error('Erro ao gerar QR Code:', err);
      }
    };
    gerarQR();
  }, [bairroNome]);

  // Renderizar o Canvas sempre que um parâmetro mudar
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !qrDataUrl) return;

    const ctx = canvas.getContext('2d');
    const width = 1080;
    const height = 1350; // Proporção 4:5 ideal para WhatsApp & Instagram

    canvas.width = width;
    canvas.height = height;

    // 1. Fundo com Gradiente
    let gradiente;
    if (temaCor === 'ouro') {
      gradiente = ctx.createLinearGradient(0, 0, width, height);
      gradiente.addColorStop(0, '#FFFDF9');
      gradiente.addColorStop(0.3, '#FEF3C7');
      gradiente.addColorStop(1, '#FDE68A');
    } else if (temaCor === 'pasto') {
      gradiente = ctx.createLinearGradient(0, 0, width, height);
      gradiente.addColorStop(0, '#FDF8EE');
      gradiente.addColorStop(0.5, '#DCFCE7');
      gradiente.addColorStop(1, '#BBF7D0');
    } else {
      // Fazenda Rústico
      gradiente = ctx.createLinearGradient(0, 0, width, height);
      gradiente.addColorStop(0, '#FFFDF9');
      gradiente.addColorStop(0.5, '#F5E6D3');
      gradiente.addColorStop(1, '#E6D2BC');
    }
    ctx.fillStyle = gradiente;
    ctx.fillRect(0, 0, width, height);

    // 2. Borda Estilizada Artesanal
    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 14;
    ctx.strokeRect(30, 30, width - 60, height - 60);

    ctx.strokeStyle = '#78350F';
    ctx.lineWidth = 3;
    ctx.strokeRect(45, 45, width - 90, height - 90);

    // 3. Topo: Logo & Badge
    ctx.fillStyle = '#78350F';
    ctx.textAlign = 'center';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText('🧀  Q U E I J I N  •  L A T I C Í N I O S  D E  M I N A S', width / 2, 110);

    // 4. Selo de Parada do Bairro
    ctx.fillStyle = '#D97706';
    ctx.beginPath();
    ctx.roundRect(140, 145, width - 280, 110, 24);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'black 30px sans-serif';
    ctx.fillText(`📍 PARADA CONFIRMADA: ${bairroNome.toUpperCase()}`, width / 2, 195);
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText(`⏰ ${dataHora}`, width / 2, 235);

    // 5. Título Principal
    ctx.fillStyle = '#451A03';
    ctx.font = 'bold 54px serif';
    ctx.fillText(tituloCard, width / 2, 340);

    // 6. Box Central do Destaque / Combo
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(100, 390, width - 200, 390, 30);
    ctx.fill();
    ctx.strokeStyle = '#FBBF24';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Nome do Combo
    ctx.fillStyle = '#78350F';
    ctx.font = 'bold 44px serif';
    ctx.fillText(comboDestaque, width / 2, 610);

    // Preço Promocional
    ctx.fillStyle = '#15803D';
    ctx.font = 'black 58px sans-serif';
    ctx.fillText(precoCombo, width / 2, 695);

    ctx.fillStyle = '#78350F';
    ctx.font = 'italic 24px sans-serif';
    ctx.fillText('*Lotes limitados. Garanta sua peça antes do esgotamento da van.', width / 2, 745);

    // 7. Área do QR Code & Logo
    const carregarImagem = (src) => new Promise((resolve) => {
      const img = new Image();
      img.src = src;
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
    });

    Promise.all([carregarImagem(qrDataUrl), carregarImagem('/logo-queijin.png')]).then(([qrImg, logoImg]) => {
      if (logoImg) {
        ctx.drawImage(logoImg, width / 2 - 80, 415, 160, 160);
      } else {
        ctx.font = '100px sans-serif';
        ctx.fillText('🧀 🧈 🍯', width / 2, 510);
      }

      if (qrImg) {
        const qrBoxSize = 260;
        const qrX = 140;
        const qrY = 820;

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.roundRect(qrX - 15, qrY - 15, qrBoxSize + 30, qrBoxSize + 30, 20);
        ctx.fill();
        ctx.strokeStyle = '#D97706';
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.drawImage(qrImg, qrX, qrY, qrBoxSize, qrBoxSize);

        // Texto ao lado do QR
        ctx.textAlign = 'left';
        ctx.fillStyle = '#451A03';
        ctx.font = 'bold 36px serif';
        ctx.fillText('Reserve agora pelo celular!', 450, 890);

        ctx.fillStyle = '#78350F';
        ctx.font = '26px sans-serif';
        ctx.fillText('1. Aponte a câmera para o QR Code', 450, 950);
        ctx.fillText('2. Escolha os queijos no cardápio', 450, 995);
        ctx.fillText('3. Retire no ponto ou delivery local', 450, 1040);
      }

      // Rodapé: WhatsApp e Redes
      ctx.textAlign = 'center';
      ctx.fillStyle = '#15803D';
      ctx.beginPath();
      ctx.roundRect(100, 1140, width - 200, 100, 20);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'black 34px sans-serif';
      ctx.fillText(`💬 PEDIDOS NO WHATSAPP: ${telefoneWhats}`, width / 2, 1205);
    });

  }, [bairroNome, dataHora, tituloCard, comboDestaque, precoCombo, chamadaCTA, telefoneWhats, temaCor, qrDataUrl]);

  // Função para Baixar a Imagem Gerada
  const baixarCardPNG = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    setGerando(true);
    setTimeout(() => {
      const link = document.createElement('a');
      link.download = `queijin_card_${bairroNome.split(' ')[0].toLowerCase()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      setGerando(false);
    }, 500);
  };

  return (
    <div className="space-y-8 pb-16">
      
      {/* Topo do Estúdio */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-editorial text-2xl font-extrabold text-fazenda-dark flex items-center gap-2">
            <Palette className="w-6 h-6 text-queijo" />
            Estúdio MCP Canvas — Cartão Digital WhatsApp com QR Code
          </h2>
          <p className="text-xs text-fazenda-light">
            Crie cartazes promocionais em alta resolução para enviar nos grupos de moradores dos bairros
          </p>
        </div>

        <button
          onClick={baixarCardPNG}
          disabled={gerando}
          className="px-5 py-3 bg-gradient-to-r from-queijo to-queijo-dark hover:from-queijo-light hover:to-queijo text-fazenda-dark font-black text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center gap-2 self-start active:scale-95"
        >
          <Download className="w-4 h-4" />
          <span>{gerando ? 'Gerando Imagem...' : 'Baixar Card PNG em Alta Resolução'}</span>
        </button>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        
        {/* COLUNA ESQUERDA: CONTROLES DE EDIÇÃO (6 colunas) */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-amber-200/80 shadow-sm space-y-4">
          <h3 className="font-editorial text-lg font-bold text-fazenda-dark border-b border-fazenda/10 pb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-queijo" />
            Personalizar Conteúdo do Card
          </h3>

          <div className="space-y-3.5 text-xs">
            {/* Tema de Cores */}
            <div>
              <label className="font-bold text-fazenda-dark block mb-1">Paleta Visual do Card</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'ouro', label: '🧀 Ouro Canastra' },
                  { id: 'pasto', label: '🌿 Verde Pasto' },
                  { id: 'fazenda', label: '🪵 Rústico Fazenda' }
                ].map(t => (
                  <button
                    key={t.id}
                    onClick={() => setTemaCor(t.id)}
                    className={`p-2 rounded-xl border text-[11px] font-bold transition-all ${
                      temaCor === t.id
                        ? 'bg-amber-100 border-queijo text-fazenda-dark ring-2 ring-queijo'
                        : 'bg-creme-50 border-amber-200 text-fazenda hover:bg-amber-50'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Bairro & Horário */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-fazenda-dark block mb-1">Bairro da Parada</label>
                <input
                  type="text"
                  value={bairroNome}
                  onChange={e => setBairroNome(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-amber-200 bg-creme-50 text-xs text-fazenda-dark focus:ring-2 focus:ring-queijo"
                />
              </div>

              <div>
                <label className="font-bold text-fazenda-dark block mb-1">Data & Horário</label>
                <input
                  type="text"
                  value={dataHora}
                  onChange={e => setDataHora(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-amber-200 bg-creme-50 text-xs text-fazenda-dark focus:ring-2 focus:ring-queijo"
                />
              </div>
            </div>

            {/* Título de Impacto */}
            <div>
              <label className="font-bold text-fazenda-dark block mb-1">Slogan / Chamada Principal</label>
              <input
                type="text"
                value={tituloCard}
                onChange={e => setTituloCard(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-amber-200 bg-creme-50 text-xs text-fazenda-dark focus:ring-2 focus:ring-queijo font-bold"
              />
            </div>

            {/* Combo em Destaque & Preço */}
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <label className="font-bold text-fazenda-dark block mb-1">Combo em Destaque</label>
                <input
                  type="text"
                  value={comboDestaque}
                  onChange={e => setComboDestaque(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-amber-200 bg-creme-50 text-xs text-fazenda-dark focus:ring-2 focus:ring-queijo"
                />
              </div>

              <div>
                <label className="font-bold text-fazenda-dark block mb-1">Preço Especial</label>
                <input
                  type="text"
                  value={precoCombo}
                  onChange={e => setPrecoCombo(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-amber-200 bg-creme-50 text-xs text-fazenda-dark focus:ring-2 focus:ring-queijo font-bold font-mono"
                />
              </div>
            </div>

            {/* WhatsApp de Atendimento */}
            <div>
              <label className="font-bold text-fazenda-dark block mb-1">Telefone WhatsApp</label>
              <input
                type="text"
                value={telefoneWhats}
                onChange={e => setTelefoneWhats(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-amber-200 bg-creme-50 text-xs text-fazenda-dark focus:ring-2 focus:ring-queijo"
              />
            </div>

            <div className="pt-2">
              <button
                onClick={baixarCardPNG}
                className="w-full py-3 bg-fazenda-dark hover:bg-fazenda text-creme-100 rounded-xl font-bold flex items-center justify-center gap-2 shadow-sm"
              >
                <Download className="w-4 h-4 text-queijo" />
                <span>Salvar Imagem PNG (1080x1350)</span>
              </button>
            </div>
          </div>
        </div>

        {/* COLUNA DIREITA: PREVIEW DO CANVAS EM TEMPO REAL (7 colunas) */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="bg-white rounded-3xl p-4 sm:p-6 border border-amber-200/80 shadow-artesanal max-w-md w-full">
            <div className="flex items-center justify-between text-xs text-fazenda-light mb-3">
              <span className="font-bold uppercase tracking-wider flex items-center gap-1">
                <QrCode className="w-4 h-4 text-queijo" /> Pré-visualização do Card
              </span>
              <span>Proporção 4:5 (WhatsApp)</span>
            </div>

            {/* O Elemento Canvas Real */}
            <div className="rounded-2xl overflow-hidden shadow-md border border-amber-300">
              <canvas
                ref={canvasRef}
                className="w-full h-auto block"
              />
            </div>

            <p className="text-[11px] text-center text-fazenda-light mt-3">
              ✨ O QR Code gerado direciona diretamente para o cardápio da parada do bairro configurado.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
