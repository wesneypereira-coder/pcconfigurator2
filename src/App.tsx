import { useState } from 'react';
import { 
  motion, 
  AnimatePresence 
} from 'motion/react';
import { 
  Cpu, 
  Database, 
  Zap, 
  Monitor, 
  CheckCircle, 
  Mail, 
  User, 
  Phone, 
  HardDrive, 
  Dna, 
  Terminal, 
  Send,
  Layers,
  ChevronRight,
  ShieldCheck,
  Server,
  Settings,
  Wifi,
  Eye
} from 'lucide-react';

// --- Types ---

interface UserInfo {
  name: string;
  email: string;
  phone: string;
}

interface PCConfig {
  serviceType: 'torre' | 'recondicionado' | 'servidor' | 'servico' | null;
  // Torre / Recondicionado / Servidor
  cpuBrand: 'Intel' | 'AMD' | 'Qualquer' | null;
  ramType: 'DDR4' | 'DDR5' | null;
  ramSpeed: string | null;
  ramCapacity: '8GB' | '16GB' | '32GB' | '64GB' | '128GB' | null;
  gpuTier: 'Nenhuma (Gráficos Integrados)' | 'Gama Baixa / Entrada' | 'Gama Média / Intermediária' | 'Gama Alta / Entusiasta' | null;
  storage: '240GB/256GB' | '480GB/512GB' | '1TB' | '2TB' | '4TB' | null;
  
  // Recondicionado specific
  formFactor: 'Mini PC' | 'SFF (Small Form Factor)' | 'Desktop / Tower' | null;
  os: 'Windows 10 Pro' | 'Windows 11 Pro' | 'Linux' | 'Nenhum' | null;
  software: string;

  // Servidor specific
  serverType: 'Residencial / Personal Cloud' | 'Empresarial / Enterprise' | null;

  // Serviços specific
  serviceSelection: string[];
  
  rgb: boolean;
  useCase: string;
  additionalNotes: string;
}

// --- Components ---

const StepIndicator = ({ current, total }: { current: number; total: number }) => (
  <div className="flex gap-2 mb-10 justify-center">
    {Array.from({ length: total }).map((_, i) => (
      <div 
        key={i} 
        className={`h-1 rounded-full transition-all duration-700 ${
          i < current ? 'bg-brand w-8' : i === current ? 'bg-brand w-12 shadow-sm shadow-brand/20' : 'bg-zinc-200 w-4'
        }`}
      />
    ))}
  </div>
);

export default function App() {
  const [step, setStep] = useState(0);
  const [userInfo, setUserInfo] = useState<UserInfo>({ name: '', email: '', phone: '' });
  const [config, setConfig] = useState<PCConfig>({
    serviceType: null,
    cpuBrand: null,
    ramType: null,
    ramSpeed: null,
    ramCapacity: null,
    gpuTier: null,
    storage: null,
    formFactor: null,
    os: null,
    software: '',
    serverType: null,
    serviceSelection: [],
    rgb: false,
    useCase: '',
    additionalNotes: '',
  });

  const handleNext = () => setStep((s) => s + 1);
  const handleBack = () => setStep((s) => Math.max(s - 1, 0));

  const isFormValid = userInfo.name && userInfo.email && userInfo.phone;

  const sendEmail = () => {
    const subject = `[Solicitação WYMD] ${config.serviceType?.toUpperCase()} - ${userInfo.name}`;
    
    let configDetails = `TIPO DE SERVIÇO: ${config.serviceType?.toUpperCase()}\n\n`;

    if (config.serviceType === 'torre' || config.serviceType === 'recondicionado' || config.serviceType === 'servidor') {
      if (config.cpuBrand) configDetails += `- Processador: ${config.cpuBrand}\n`;
      if (config.ramCapacity) configDetails += `- RAM: ${config.ramCapacity} (${config.ramType || ''} ${config.ramSpeed || ''})\n`;
      if (config.storage) configDetails += `- Armazenamento: ${config.storage}\n`;
      if (config.serviceType === 'torre' && config.gpuTier) configDetails += `- Placa Gráfica: ${config.gpuTier}\n`;
    }

    if (config.serviceType === 'recondicionado') {
      configDetails += `- Formato: ${config.formFactor}\n`;
      configDetails += `- Sistema Operativo: ${config.os}\n`;
      configDetails += `- Softwares: ${config.software || 'Padrão'}\n`;
    }

    if (config.serviceType === 'servidor') {
      configDetails += `- Tipo de Servidor: ${config.serverType}\n`;
    }

    if (config.serviceType === 'servico') {
      configDetails += `- Serviços: ${config.serviceSelection.join(', ')}\n`;
    }

    if (config.serviceType === 'torre') configDetails += `- RGB: ${config.rgb ? 'Sim' : 'Não'}\n`;
    if (config.useCase) configDetails += `- Finalidade: ${config.useCase}\n`;

    const body = `
Olá Equipa WYMD,

Gostaria de solicitar um orçamento/detalhamento técnico conforme as escolhas abaixo:

DADOS DE CONTACTO:
- Nome: ${userInfo.name}
- Email: ${userInfo.email}
- Telemóvel: ${userInfo.phone}

ESPECIFICAÇÕES TÉCNICAS:
${configDetails}

NOTAS ADICIONAIS DO CLIENTE:
${config.additionalNotes || 'Sem observações extras.'}

Aguardo feedback sobre prazos e valores.
Atenciosamente.
    `.trim();

    const mailtoUrl = `mailto:contato@wymd.pt?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  };

  const renderStep = () => {
    switch (step) {
      case 0: // Service Choice
        return (
          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="space-y-10 max-w-5xl mx-auto">
            <div className="text-center">
              <h2 className="text-4xl font-display font-bold text-brand mb-4">O que pretende configurar?</h2>
              <p className="text-zinc-500">Selecione uma categoria para personalizarmos o seu atendimento.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { id: 'torre', label: 'Torre Custom', icon: Monitor, desc: 'Computadores montados à medida para Gaming ou Trabalho.' },
                { id: 'recondicionado', label: 'Recondicionado', icon: Settings, desc: 'Desktops, SFF ou Mini PCs profissionais com garantia.' },
                { id: 'servidor', label: 'Servidor', icon: Server, desc: 'Configuração de servidores residenciais ou empresariais.' },
                { id: 'servico', label: 'Serviços Técnicos', icon: Wifi, desc: 'Redes WiFi, Cabeadas e instalação de sistemas CCTV.' },
              ].map((item) => (
                <button 
                  key={item.id}
                  onClick={() => {
                    setConfig({ ...config, serviceType: item.id as any });
                    setStep(1);
                  }}
                  className="p-8 rounded-3xl border-2 border-zinc-200 bg-white hover:border-brand hover:shadow-2xl hover:shadow-brand/5 transition-all text-left flex flex-col group relative overflow-hidden"
                >
                  <div className="w-14 h-14 rounded-2xl bg-zinc-100 flex items-center justify-center mb-6 text-zinc-400 group-hover:bg-brand group-hover:text-white transition-all shadow-inner">
                    <item.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-zinc-800 mb-2">{item.label}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed font-medium">{item.desc}</p>
                  <div className="absolute top-1/2 right-4 -translate-y-1/2 opacity-0 group-hover:opacity-10 group-hover:right-6 transition-all">
                    <ChevronRight className="w-20 h-20 text-brand" />
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        );

      case 1: // Contact Form
        return (
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="space-y-8 max-w-md mx-auto">
            <div className="text-center">
              <h2 className="text-3xl font-display font-bold text-brand mb-2">Seus Dados</h2>
              <p className="text-zinc-500">Precisamos destes dados para o envio do orçamento.</p>
            </div>
            <div className="space-y-4">
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                <input type="text" placeholder="Nome Completo" value={userInfo.name} onChange={(e) => setUserInfo({ ...userInfo, name: e.target.value })} className="w-full bg-white border border-zinc-200 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-brand transition-all text-zinc-800 shadow-sm" />
              </div>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                <input type="email" placeholder="Endereço de Email" value={userInfo.email} onChange={(e) => setUserInfo({ ...userInfo, email: e.target.value })} className="w-full bg-white border border-zinc-200 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-brand transition-all text-zinc-800 shadow-sm" />
              </div>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                <input type="tel" placeholder="Telefone / WhatsApp" value={userInfo.phone} onChange={(e) => setUserInfo({ ...userInfo, phone: e.target.value })} className="w-full bg-white border border-zinc-200 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-brand transition-all text-zinc-800 shadow-sm" />
              </div>
            </div>
            <div className="flex gap-4 pt-2">
              <button onClick={handleBack} className="flex-1 font-bold text-zinc-400 hover:text-zinc-600 transition-colors">Voltar</button>
              <button disabled={!isFormValid} onClick={handleNext} className="flex-[2] btn-cta disabled:opacity-50 disabled:shadow-none">Seguinte <ChevronRight className="w-5 h-5 ml-1" /></button>
            </div>
          </motion.div>
        );

      case 2: // Conditional Routing - Specs or Services
        if (config.serviceType === 'servico') {
          return (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 max-w-2xl mx-auto">
              <div className="text-center">
                <h2 className="text-3xl font-display font-bold text-brand mb-2">Serviços Pretendidos</h2>
                <p className="text-zinc-500">Selecione uma ou mais opções para o seu projeto.</p>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {[
                  { id: 'wifi', label: 'WiFi Profissional / Redes Mesh', icon: Wifi },
                  { id: 'cabling', label: 'Rede Estruturada (Cablagem)', icon: Layers },
                  { id: 'cctv', label: 'Sistemas de Video Vigilância (CCTV)', icon: Eye },
                  { id: 'maintenance', label: 'Manutenção Preventiva / Limpeza', icon: Settings }
                ].map(s => (
                  <button 
                    key={s.id}
                    onClick={() => {
                      const list = config.serviceSelection;
                      const next = list.includes(s.label) ? list.filter(x => x !== s.label) : [...list, s.label];
                      setConfig({...config, serviceSelection: next});
                    }}
                    className={`p-6 rounded-2xl border-2 text-left flex items-center justify-between transition-all ${config.serviceSelection.includes(s.label) ? 'border-brand bg-brand/5 shadow-md shadow-brand/10' : 'border-zinc-200 bg-white'}`}
                  >
                    <div className="flex items-center gap-4">
                      <s.icon className={`w-6 h-6 ${config.serviceSelection.includes(s.label) ? 'text-brand' : 'text-zinc-300'}`} />
                      <span className={`font-bold text-lg ${config.serviceSelection.includes(s.label) ? 'text-brand' : 'text-zinc-700'}`}>{s.label}</span>
                    </div>
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${config.serviceSelection.includes(s.label) ? 'bg-brand border-brand' : 'border-zinc-200'}`}>
                      {config.serviceSelection.includes(s.label) && <CheckCircle className="w-4 h-4 text-white" />}
                    </div>
                  </button>
                ))}
              </div>
              <div className="flex gap-4 pt-6">
                <button onClick={handleBack} className="flex-1 text-zinc-400 font-bold border border-zinc-200 rounded-2xl bg-white">Voltar</button>
                <button onClick={() => setStep(10)} className="flex-[2] btn-cta">Avançar para Detalhes</button>
              </div>
            </motion.div>
          );
        }

        if (config.serviceType === 'servidor') {
          return (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10 max-w-2xl mx-auto">
               <div className="text-center">
                <h2 className="text-3xl font-display font-bold text-brand mb-2">Ambiente do Servidor</h2>
                <p className="text-zinc-500">Defina o tipo de carga de trabalho e infraestrutura.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { id: 'Residencial / Personal Cloud', label: 'Residencial', icon: User, desc: 'Streaming, Backups e domótica.' },
                  { id: 'Empresarial / Enterprise', label: 'Empresarial', icon: ShieldCheck, desc: 'Virtualização, Base de dados e Storage.' }
                ].map(t => (
                  <button 
                    key={t.id}
                    onClick={() => { setConfig({...config, serverType: t.id as any}); setStep(3); }}
                    className={`p-10 rounded-3xl border-2 flex flex-col items-center text-center transition-all group ${config.serverType === t.id ? 'border-brand bg-brand/5 shadow-xl' : 'border-zinc-200 bg-white hover:border-brand/30'}`}
                  >
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all ${config.serverType === t.id ? 'bg-brand text-white shadow-lg shadow-brand/30' : 'bg-zinc-100 text-zinc-300'}`}>
                      <t.icon className="w-8 h-8" />
                    </div>
                    <span className="text-xl font-bold text-zinc-800 mb-2">{t.label}</span>
                    <p className="text-xs text-zinc-400 font-medium px-4">{t.desc}</p>
                  </button>
                ))}
              </div>
              <button onClick={handleBack} className="w-full py-4 text-zinc-400 font-bold hover:text-brand transition-colors">Voltar</button>
            </motion.div>
          );
        }

        if (config.serviceType === 'recondicionado') {
          return (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10 max-w-4xl mx-auto">
              <div className="text-center">
                <h2 className="text-3xl font-display font-bold text-brand mb-2">Formato Físico</h2>
                <p className="text-zinc-500">Escolha o chassi que melhor se adapta ao espaço disponível.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { id: 'Mini PC', icon: Zap, size: 'Ultra Compacto' },
                  { id: 'SFF (Small Form Factor)', icon: Layers, size: 'Eeconómico / Horizontal' },
                  { id: 'Desktop / Tower', icon: Monitor, size: 'Expansível / Vertical' }
                ].map(f => (
                  <button 
                    key={f.id} 
                    onClick={() => { setConfig({...config, formFactor: f.id as any}); setStep(3); }}
                    className={`p-10 rounded-3xl border-2 transition-all flex flex-col items-center group relative overflow-hidden ${config.formFactor === f.id ? 'border-brand bg-brand/5 shadow-2xl' : 'border-zinc-200 bg-white hover:border-brand/30'}`}
                  >
                    <f.icon className={`w-10 h-10 mb-6 ${config.formFactor === f.id ? 'text-brand' : 'text-zinc-300'}`} />
                    <span className="text-lg font-bold text-zinc-800 mb-1">{f.id}</span>
                    <span className="text-[10px] text-zinc-400 font-mono tracking-widest uppercase">{f.size}</span>
                  </button>
                ))}
              </div>
              <button onClick={handleBack} className="w-full py-4 text-zinc-400 font-bold hover:text-brand transition-colors">Voltar</button>
            </motion.div>
          );
        }

        // Default: Torre Logic (CPU)
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 max-w-2xl mx-auto">
            <div className="text-center">
              <h2 className="text-3xl font-display font-bold text-brand mb-2">Processador</h2>
              <p className="text-zinc-500">Escolha a base do seu novo computador.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {['Intel', 'AMD', 'Qualquer'].map(c => (
                <button 
                  key={c}
                  onClick={() => { setConfig({...config, cpuBrand: c as any}); setStep(3); }}
                  className={`p-8 rounded-3xl border-2 transition-all group ${config.cpuBrand === c ? 'border-brand bg-brand/5 shadow-lg' : 'border-zinc-200 bg-white hover:border-brand/40 shadow-sm'}`}
                >
                  <Cpu className={`w-8 h-8 mx-auto mb-4 ${config.cpuBrand === c ? 'text-brand' : 'text-zinc-200'}`} />
                  <span className={`block font-bold transition-colors ${config.cpuBrand === c ? 'text-brand' : 'text-zinc-800'}`}>{c}</span>
                </button>
              ))}
            </div>
            <button onClick={handleBack} className="w-full py-4 text-zinc-400 font-bold hover:text-brand transition-colors">Voltar</button>
          </motion.div>
        );

      case 3: // Common: Memory Std
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10 max-w-3xl mx-auto">
             <div className="text-center">
              <h2 className="text-3xl font-display font-bold text-brand mb-6">Tipo de Memória & Velocidade</h2>
              <div className="flex justify-center gap-6">
                {['DDR4', 'DDR5'].map(m => (
                   <button 
                    key={m} 
                    onClick={() => setConfig({...config, ramType: m as any, ramSpeed: null})}
                    className={`px-12 py-4 rounded-full font-bold border-2 transition-all ${config.ramType === m ? 'bg-brand text-white border-brand shadow-lg shadow-brand/20' : 'bg-white text-zinc-400 border-zinc-200 shadow-sm'}`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
            {config.ramType && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                 {(config.ramType === 'DDR4' ? ['3200MHz', '3600MHz'] : ['5200MHz', '6000MHz', '6400MHz']).map(s => (
                   <button 
                    key={s} 
                    onClick={() => { setConfig({...config, ramSpeed: s}); setStep(4); }}
                    className={`p-5 rounded-2xl border-2 transition-all font-mono text-xs font-bold ${config.ramSpeed === s ? 'border-brand bg-brand/5 text-brand' : 'border-zinc-200 bg-white text-zinc-400 shadow-sm'}`}
                   >
                     {s}
                   </button>
                 ))}
              </motion.div>
            )}
            <button onClick={handleBack} className="w-full py-4 text-zinc-400 font-bold hover:text-brand transition-colors">Voltar</button>
          </motion.div>
        );

      case 4: // Common: RAM Capacity
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10 max-w-4xl mx-auto">
            <div className="text-center">
              <h2 className="text-3xl font-display font-bold text-brand mb-2">Capacidade de Memória</h2>
              <p className="text-zinc-500">Defina o volume de memória instalada.</p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              {['8GB', '16GB', '32GB', '64GB', '128GB'].map(cap => (
                <button 
                  key={cap} 
                  onClick={() => { setConfig({...config, ramCapacity: cap as any}); setStep(5); }}
                  className={`p-8 rounded-3xl border-2 transition-all flex flex-col items-center group ${config.ramCapacity === cap ? 'border-brand bg-brand/5 shadow-xl' : 'border-zinc-200 bg-white shadow-sm hover:border-brand/30'}`}
                >
                  <Layers className={`w-8 h-8 mb-4 transition-colors ${config.ramCapacity === cap ? 'text-brand' : 'text-zinc-200 group-hover:text-brand/40'}`} />
                  <span className={`text-lg font-mono font-black ${config.ramCapacity === cap ? 'text-brand' : 'text-zinc-800'}`}>{cap}</span>
                </button>
              ))}
            </div>
            <button onClick={handleBack} className="w-full py-4 text-zinc-400 font-bold hover:text-brand transition-colors">Voltar</button>
          </motion.div>
        );

      case 5: // Conditional Step: GPU for Torre
        if (config.serviceType === 'torre') {
          return (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10 max-w-5xl mx-auto">
               <div className="text-center">
                <h2 className="text-4xl font-display font-bold text-brand mb-2">Placa de Vídeo (GPU)</h2>
                <p className="text-zinc-500">Selecione o nível de processamento gráfico pretendido.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                 {[
                  { id: 'Nenhuma (Gráficos Integrados)', icon: Monitor, tech: 'UHD Specs', desc: 'Ideal para escritório, navegação e trabalho leve.' },
                  { id: 'Gama Baixa / Entrada', icon: Zap, tech: '1080p Essential', desc: 'Jogos leves, eSports e edição fotográfica básica.' },
                  { id: 'Gama Média / Intermediária', icon: ChevronRight, tech: '1440p / 2K Pro', desc: 'Sweet spot para gaming avançado e Ray Tracing.' },
                  { id: 'Gama Alta / Entusiasta', icon: Zap, tech: '4K Extreme', desc: 'Concebida para o máximo desempenho e renderização 3D.' }
                ].map(item => (
                   <button 
                    key={item.id} 
                    onClick={() => { setConfig({...config, gpuTier: item.id as any}); setStep(6); }}
                    className={`p-6 rounded-3xl border-2 text-left flex flex-col justify-between h-[220px] transition-all group ${config.gpuTier === item.id ? 'border-brand bg-brand/5 shadow-2xl' : 'border-zinc-200 bg-white hover:border-brand/30 shadow-sm'}`}
                   >
                      <div>
                        <div className={`w-10 h-10 rounded-xl mb-6 flex items-center justify-center transition-all shadow-inner ${config.gpuTier === item.id ? 'bg-brand text-white' : 'bg-zinc-50 text-zinc-300 group-hover:text-brand'}`}>
                          <item.icon className="w-5 h-5" />
                        </div>
                        <h4 className="text-base font-bold text-zinc-800 mb-1 leading-tight">{item.id}</h4>
                        <span className="text-[10px] text-brand font-mono font-bold uppercase tracking-widest block mb-4">{item.tech}</span>
                      </div>
                      <p className="text-xs text-zinc-400 font-medium leading-relaxed">{item.desc}</p>
                   </button>
                ))}
              </div>
              <button onClick={handleBack} className="w-full py-4 text-zinc-400 font-bold hover:text-brand transition-colors">Voltar</button>
            </motion.div>
          );
        }
        setStep(6); return null;

      case 6: // Storage
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10 max-w-4xl mx-auto">
            <div className="text-center">
              <h2 className="text-3xl font-display font-bold text-brand mb-2">Armazenamento SSD</h2>
              <p className="text-zinc-500">Drives de alta velocidade para os seus dados.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {['240GB/256GB', '480GB/512GB', '1TB', '2TB', '4TB'].map(s => (
                <button 
                  key={s} 
                  onClick={() => { setConfig({...config, storage: s as any}); setStep(config.serviceType === 'recondicionado' ? 7 : config.serviceType === 'torre' ? 8 : 10); }}
                  className={`p-8 rounded-3xl border-2 transition-all flex flex-col items-center group ${config.storage === s ? 'border-brand bg-brand/5 shadow-xl' : 'border-zinc-200 bg-white shadow-sm hover:border-brand/30'}`}
                >
                  <HardDrive className={`w-8 h-8 mb-4 ${config.storage === s ? 'text-brand' : 'text-zinc-200'}`} />
                  <span className={`text-sm font-mono font-black ${config.storage === s ? 'text-brand' : 'text-zinc-800'}`}>{s.split('/')[0]}</span>
                </button>
              ))}
            </div>
            <button onClick={handleBack} className="w-full py-4 text-zinc-400 font-bold hover:text-brand transition-colors">Voltar</button>
          </motion.div>
        );

      case 7: // Recondicionado: OS & Soft
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 max-w-2xl mx-auto">
             <div className="text-center">
              <h2 className="text-3xl font-display font-bold text-brand mb-2">Configuração do Sistema</h2>
              <p className="text-zinc-500">Escolha o ambiente de software para o seu recondicionado.</p>
            </div>
            <div className="space-y-8">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {['Windows 11 Pro', 'Windows 10 Pro', 'Linux', 'Nenhum'].map(o => (
                  <button key={o} onClick={() => setConfig({...config, os: o as any})} className={`py-4 rounded-xl border-2 text-xs font-bold transition-all ${config.os === o ? 'border-brand bg-brand/5 text-brand shadow-sm' : 'border-zinc-200 bg-white text-zinc-400'}`}>{o}</button>
                ))}
              </div>
              <div className="space-y-2">
                 <label className="text-[10px] uppercase font-mono font-bold text-zinc-400 tracking-widest flex items-center gap-2 px-1">
                   <Settings className="w-3 h-3" /> Softwares Necessários
                 </label>
                 <textarea 
                  value={config.software} 
                  onChange={(e) => setConfig({...config, software: e.target.value})} 
                  placeholder="Ex: Microsoft Office, Autocad, VS Code, Browser prioritário..."
                  className="w-full bg-white border border-zinc-200 rounded-3xl p-6 text-sm focus:border-brand outline-none h-32 shadow-inner"
                />
              </div>
              <div className="flex gap-4">
                <button onClick={handleBack} className="flex-1 font-bold text-zinc-400">Voltar</button>
                <button disabled={!config.os} onClick={() => setStep(10)} className="flex-[2] btn-cta">Próximo Passo</button>
              </div>
            </div>
          </motion.div>
        );

      case 8: // Torre Stylizing
        return (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10 max-w-2xl mx-auto">
             <div className="text-center">
              <h2 className="text-3xl font-display font-bold text-brand mb-2">Visuais & Iluminação</h2>
              <p className="text-zinc-500">Dê o toque final ao design da sua máquina.</p>
            </div>
            <button 
              onClick={() => setConfig({...config, rgb: !config.rgb})}
              className={`w-full p-10 rounded-3xl border-2 flex items-center gap-8 text-left transition-all group overflow-hidden relative ${config.rgb ? 'border-success bg-success/5 shadow-2xl shadow-success/10' : 'border-zinc-200 bg-white shadow-sm'}`}
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all shadow-inner ${config.rgb ? 'bg-success text-white' : 'bg-zinc-100 text-zinc-300'}`}>
                <Zap className="w-8 h-8" />
              </div>
              <div className="flex-1">
                <h3 className={`text-xl font-bold mb-1 ${config.rgb ? 'text-success' : 'text-zinc-800'}`}>Estética RGB Avançada</h3>
                <p className="text-sm text-zinc-400 font-medium">Controlo total de iluminação sincronizada em todos os componentes.</p>
              </div>
              <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${config.rgb ? 'bg-success border-success' : 'border-zinc-200'}`}>
                {config.rgb && <CheckCircle className="w-5 h-5 text-white" />}
              </div>
            </button>
            <div className="flex gap-4">
              <button onClick={handleBack} className="flex-1 font-bold text-zinc-400">Voltar</button>
              <button onClick={() => setStep(10)} className="flex-[2] btn-cta">Finalizar Personalização</button>
            </div>
          </motion.div>
        );

      case 10: // Summary & Notes
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-10 max-w-3xl mx-auto">
             <div className="text-center">
              <h2 className="text-3xl font-display font-bold text-brand mb-2">Revisão & Finalidade</h2>
              <p className="text-zinc-500">Ajude-nos a otimizar a sua proposta técnica.</p>
            </div>
            <div className="space-y-8">
               <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                {['Gaming', 'Profissional', 'Vídeo / Designer', 'Escritório', 'Familiar'].map((u) => (
                  <button 
                  key={u} 
                  onClick={() => setConfig({ ...config, useCase: u })} 
                  className={`py-3 px-2 rounded-xl border-2 text-xs font-bold transition-all text-center leading-tight h-14 flex items-center justify-center ${config.useCase === u ? 'border-brand bg-brand/5 text-brand shadow-sm' : 'border-zinc-200 bg-white text-zinc-400'}`}
                >
                  {u}
                </button>
                ))}
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-mono font-bold text-zinc-400 tracking-widest px-1">Instruções ou Detalhes Específicos</label>
                <textarea 
                  value={config.additionalNotes} 
                  onChange={(e) => setConfig({ ...config, additionalNotes: e.target.value })} 
                  className="w-full bg-white border border-zinc-200 rounded-3xl p-6 text-sm focus:border-brand outline-none h-32 shadow-sm" 
                  placeholder="Ex: Preciso de Fatura com NIF prioritário, local de instalação específico..." 
                />
              </div>

              <div className="glass-panel p-8 rounded-3xl space-y-6">
                <div className="flex items-center justify-between border-b border-black/5 pb-4">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-success" />
                    <span className="font-bold uppercase tracking-wider text-xs text-zinc-700">Verificação do Projecto</span>
                  </div>
                  <span className="text-[10px] text-zinc-400 font-mono font-bold bg-zinc-50 px-3 py-1 rounded-full">{config.serviceType?.toUpperCase()}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                  <div className="flex justify-between text-xs border-b border-black/5 py-1">
                    <span className="text-zinc-400">Cliente</span>
                    <span className="text-zinc-800 font-bold">{userInfo.name}</span>
                  </div>
                  <div className="flex justify-between text-xs border-b border-black/5 py-1">
                    <span className="text-zinc-400">Telemóvel</span>
                    <span className="text-zinc-800 font-bold">{userInfo.phone}</span>
                  </div>
                  {config.serviceType !== 'servico' && (
                    <>
                      <div className="flex justify-between text-xs border-b border-black/5 py-1">
                        <span className="text-zinc-400">RAM</span>
                        <span className="text-zinc-800 font-bold">{config.ramCapacity} {config.ramType}</span>
                      </div>
                      <div className="flex justify-between text-xs border-b border-black/5 py-1">
                        <span className="text-zinc-400">Armazenamento</span>
                        <span className="text-zinc-800 font-bold">{config.storage}</span>
                      </div>
                    </>
                  )}
                  {config.serviceType === 'servico' && (
                    <div className="col-span-full flex flex-col gap-1 text-xs border-b border-black/5 py-1">
                      <span className="text-zinc-400">Serviços</span>
                      <span className="text-brand font-bold">{config.serviceSelection.join(' + ') || 'Nenhum selecionado'}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button onClick={handleBack} className="flex-1 py-5 text-zinc-400 font-bold text-sm bg-white border border-zinc-200 rounded-2xl">Revisar</button>
                <button onClick={sendEmail} className="flex-[2] btn-cta shadow-2xl shadow-cta/20 text-base">Enviar Solicitação <Send className="w-5 h-5 ml-2" /></button>
              </div>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen technical-grid flex flex-col relative overflow-hidden font-sans bg-bg-page pb-20">
      <div className="absolute top-[-5%] left-[-5%] w-[40%] h-[40%] bg-brand/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cta/5 blur-[120px] rounded-full pointer-events-none" />

      <header className="p-6 md:px-12 md:py-10 flex justify-between items-center z-10 border-b border-black/5 bg-white/60 backdrop-blur-md sticky top-0 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-brand flex items-center justify-center shadow-xl shadow-brand/30">
            <Terminal className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-display font-black leading-[0.85] text-zinc-800 tracking-tighter">WYMD<br/><span className="text-brand text-[11px] uppercase tracking-[0.4em] font-black">Digital Hub</span></h1>
          </div>
        </div>
        <div className="hidden lg:flex items-center gap-10 text-[10px] font-mono uppercase tracking-[0.25em] text-zinc-400 font-bold">
           <span className="flex items-center gap-2 group cursor-default hover:text-brand transition-colors"><ShieldCheck className="w-4 h-4 text-brand" /> Verified Specs</span>
           <span className="flex items-center gap-2 group cursor-default hover:text-cta transition-colors"><Zap className="w-4 h-4 text-cta" /> High Velocity</span>
           <span className="flex items-center gap-2 group cursor-default hover:text-success transition-colors"><CheckCircle className="w-4 h-4 text-success" /> Guaranteed Tech</span>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-12 flex flex-col justify-center z-10 relative">
        <AnimatePresence mode="wait">
          <div key={step}>
            {step > 1 && <StepIndicator current={step - 2} total={5} />}
            {renderStep()}
          </div>
        </AnimatePresence>
      </main>

      <footer className="p-12 text-center z-10">
        <div className="w-full max-w-sm h-px bg-zinc-200 mx-auto mb-8" />
        <div className="space-y-3">
          <p className="text-[10px] text-zinc-400 font-mono tracking-[0.4em] uppercase font-heavy">
            &copy; 2026 WYMD DIGITAL // PORTUGUAL
          </p>
          <div className="flex justify-center gap-6 text-[10px] font-bold text-zinc-300 uppercase tracking-widest">
            <span>Hardware</span>
            <span className="text-brand opacity-40">•</span>
            <span>Networks</span>
            <span className="text-brand opacity-40">•</span>
            <span>Security</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
