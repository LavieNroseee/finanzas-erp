import React, { useState, useEffect, useRef } from 'react';
import { Play, CheckCircle2, Calendar, Users, BarChart3, Video, Settings, ArrowRight, MonitorPlay } from 'lucide-react';

// --- Mockup Components for Visuals ---
// Estos componentes simulan las interfaces que aparecen en las cajas moradas de tu diseño
const DashboardMockup = () => (
  <div className="bg-[#1a1c2e] p-4 rounded-xl w-full h-full min-h-[200px] border border-gray-700 shadow-xl flex flex-col gap-4">
    <div className="flex items-center gap-2 mb-2">
      <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
        <Users size={16} className="text-blue-400" />
      </div>
      <div>
        <div className="w-24 h-2 bg-gray-600 rounded"></div>
        <div className="w-16 h-2 bg-gray-700 rounded mt-1"></div>
      </div>
    </div>
    <div className="flex gap-4 items-end h-32 mt-auto border-b border-gray-700 pb-2">
      <div className="w-1/4 bg-blue-600 rounded-t h-1/2"></div>
      <div className="w-1/4 bg-indigo-500 rounded-t h-3/4"></div>
      <div className="w-1/4 bg-purple-500 rounded-t h-full"></div>
      <div className="w-1/4 bg-blue-400 rounded-t h-2/3"></div>
    </div>
  </div>
);

const ChecklistMockup = () => (
  <div className="bg-gray-100 p-6 rounded-xl w-full max-w-[250px] mx-auto h-full min-h-[250px] shadow-2xl relative">
    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#1a1c2e] w-10 h-10 rounded-full flex items-center justify-center border-4 border-[#3921b3]">
       <Settings size={18} className="text-white" />
    </div>
    <div className="space-y-4 mt-6">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="flex items-center gap-3">
          <CheckCircle2 size={18} className="text-blue-600 flex-shrink-0" />
          <div className="w-full h-2 bg-gray-300 rounded"></div>
        </div>
      ))}
    </div>
  </div>
);

const CalendarMockup = () => (
  <div className="bg-[#f5f5f7] p-2 rounded-xl w-full h-full min-h-[200px] shadow-xl text-xs overflow-hidden">
    <div className="flex justify-between items-center mb-2 px-2 text-gray-500">
      <span>Junio 2024</span>
      <div className="flex gap-1">
        <div className="w-2 h-2 rounded-full bg-red-400"></div>
        <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
        <div className="w-2 h-2 rounded-full bg-green-400"></div>
      </div>
    </div>
    <div className="grid grid-cols-5 gap-1">
      {[...Array(15)].map((_, i) => (
        <div key={i} className="bg-white p-1 h-12 rounded border border-gray-200">
          <div className="w-4 h-4 text-[8px] text-gray-400">{i + 1}</div>
          {i % 3 === 0 && <div className="mt-1 w-full h-2 bg-blue-400/50 rounded"></div>}
          {i % 5 === 0 && <div className="mt-1 w-3/4 h-2 bg-purple-400/50 rounded"></div>}
        </div>
      ))}
    </div>
  </div>
);

const VideoCallMockup = () => (
  <div className="bg-[#1c1c1c] p-2 rounded-xl w-full h-full min-h-[200px] border border-gray-700 shadow-xl flex flex-col">
    <div className="grid grid-cols-2 gap-2 flex-grow">
      <div className="bg-gray-800 rounded-lg overflow-hidden relative">
        <div className="absolute bottom-2 left-2 text-[10px] text-white bg-black/50 px-1 rounded">Mentor</div>
      </div>
      <div className="bg-gray-700 rounded-lg overflow-hidden relative">
        <div className="absolute bottom-2 left-2 text-[10px] text-white bg-black/50 px-1 rounded">Tú</div>
      </div>
      <div className="bg-gray-800 rounded-lg overflow-hidden relative"></div>
      <div className="bg-gray-700 rounded-lg overflow-hidden relative"></div>
    </div>
    <div className="flex justify-center gap-4 mt-2 py-2">
      <div className="w-6 h-6 rounded-full bg-gray-600"></div>
      <div className="w-6 h-6 rounded-full bg-red-500"></div>
      <div className="w-6 h-6 rounded-full bg-gray-600"></div>
    </div>
  </div>
);

// --- Animation Component ---
const AnimatedStep = ({ children, index, activeTab }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  // Resetear la animación cuando cambias de pestaña (botón)
  useEffect(() => {
    setIsVisible(false);
  }, [activeTab]);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 }); // Se activa cuando el 15% del elemento es visible

    const currentRef = domRef.current;
    if (currentRef) {
      setTimeout(() => observer.observe(currentRef), 100);
    }
    return () => {
      if (currentRef) observer.unobserve(currentRef);
    }
  }, [activeTab]);

  const isEven = index % 2 === 0;
  const baseClasses = "transition-all duration-1000 ease-out transform";
  // Si es par, entra desde la izquierda (-translate-x-24). Si es impar, entra desde la derecha (translate-x-24)
  const hiddenClasses = `opacity-0 ${isEven ? '-translate-x-24' : 'translate-x-24'}`;
  const visibleClasses = "opacity-100 translate-x-0";

  return (
    <div ref={domRef} className={`${baseClasses} ${isVisible ? visibleClasses : hiddenClasses}`}>
      {children}
    </div>
  );
};

// --- Main Application ---
export default function App() {
  const [activeTab, setActiveTab] = useState(0);

  // Datos para los diferentes pasos divididos por las 4 categorías (botones) - No correlativos
  const stepsData = [
    {
      id: 0,
      buttonLabel: "Entrenamiento",
      steps: [
        { number: "1", title: "Introducción al Ecosistema", description: "Comenzamos entendiendo las bases de tu negocio y presentándote nuestro ecosistema de trabajo y herramientas.", visual: <DashboardMockup /> },
        { number: "2", title: "Definición de Objetivos", description: "Trazamos metas claras y alcanzables a corto, mediano y largo plazo para alinear expectativas.", visual: <ChecklistMockup /> },
        { number: "3", title: "Planificación de Tareas", description: "Organizamos un calendario detallado con las acciones diarias que tú y tu equipo deberán ejecutar.", visual: <CalendarMockup /> },
        { number: "4", title: "Sesiones de Mentoría 1a1", description: "Nos conectamos de forma personalizada para resolver dudas, revisar avances y destrabar cuellos de botella.", visual: <VideoCallMockup /> },
        { number: "5", title: "Revisión de Métricas Base", description: "Analizamos los primeros resultados obtenidos para asegurar que la teoría se esté aplicando correctamente.", visual: <DashboardMockup /> },
        { number: "6", title: "Evaluación Final de Fase", description: "Hacemos un checklist exhaustivo para confirmar que estás listo para operar de manera independiente.", visual: <ChecklistMockup /> }
      ]
    },
    {
      id: 1,
      buttonLabel: "Consultor de Desarrollo",
      steps: [
        { number: "1", title: "Auditoría Técnica Inicial", description: "Revisamos a fondo la infraestructura actual de tu negocio para detectar vulnerabilidades y áreas de mejora.", visual: <ChecklistMockup /> },
        { number: "2", title: "Diseño de Arquitectura", description: "Creamos los cimientos técnicos y operativos que soportarán el crecimiento exponencial de tu empresa.", visual: <DashboardMockup /> },
        { number: "3", title: "Implementación Ágil", description: "Establecemos sprints de trabajo enfocados en resultados rápidos y medibles semana a semana.", visual: <CalendarMockup /> },
        { number: "4", title: "Revisiones de Proceso", description: "Llamadas semanales de control de calidad para asegurar que el desarrollo cumple los estándares.", visual: <VideoCallMockup /> },
        { number: "5", title: "Pruebas de Estrés", description: "Sometemos el nuevo sistema a escenarios extremos para garantizar su estabilidad ante alto volumen.", visual: <ChecklistMockup /> },
        { number: "6", title: "Despliegue y Optimización", description: "Lanzamos las mejoras al mercado y medimos el impacto en tiempo real a través de dashboards interactivos.", visual: <DashboardMockup /> }
      ]
    },
    {
      id: 2,
      buttonLabel: "Consultor Principal",
      steps: [
        { number: "1", title: "Estrategia Global", description: "Definimos la dirección macro de tu compañía, enfocándonos en la visión a 5 años y el posicionamiento de marca.", visual: <DashboardMockup /> },
        { number: "2", title: "Liderazgo de Equipos", description: "Te ayudamos a estructurar, contratar y liderar equipos de alto rendimiento para delegar operaciones.", visual: <ChecklistMockup /> },
        { number: "3", title: "Cronograma de Hitos", description: "Marcamos las fechas críticas en el calendario donde se tomarán decisiones clave de inversión y expansión.", visual: <CalendarMockup /> },
        { number: "4", title: "Mentoría Ejecutiva", description: "Sesiones exclusivas directas con los fundadores para afilar tu mentalidad empresarial y toma de decisiones.", visual: <VideoCallMockup /> },
        { number: "5", title: "Optimización de Capital", description: "Análisis financiero profundo para reducir costos innecesarios y maximizar el retorno de inversión (ROI).", visual: <DashboardMockup /> },
        { number: "6", title: "Reporte de Impacto", description: "Entrega de un informe completo con el crecimiento documentado y los siguientes pasos para el próximo año.", visual: <ChecklistMockup /> }
      ]
    },
    {
      id: 3,
      buttonLabel: "Alianza",
      steps: [
        { number: "1", title: "Firma de Acuerdos", description: "Establecemos los términos legales y comerciales de nuestra asociación para garantizar un ganar-ganar.", visual: <ChecklistMockup /> },
        { number: "2", title: "Sincronización de Equipos", description: "Integramos nuestras fuerzas de trabajo, estableciendo canales de comunicación directos y efectivos.", visual: <VideoCallMockup /> },
        { number: "3", title: "Calendario Conjunto", description: "Alineamos lanzamientos, campañas y promociones para maximizar el impacto de la alianza en el mercado.", visual: <CalendarMockup /> },
        { number: "4", title: "Integración de Sistemas", description: "Conectamos nuestros CRMs y plataformas para un flujo de información transparente y en tiempo real.", visual: <DashboardMockup /> },
        { number: "5", title: "Seguimiento de KPIs", description: "Monitoreamos las métricas clave de la alianza diariamente para iterar y mejorar la conversión conjunta.", visual: <DashboardMockup /> },
        { number: "6", title: "Expansión Estratégica", description: "Planificamos la penetración en nuevos mercados y la creación de nuevos productos conjuntos.", visual: <ChecklistMockup /> }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-blue-500/30">
      
      {/* --- HERO SECTION --- */}
      <section className="relative pt-12 pb-24 px-4 overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -z-10"></div>
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px] -z-10"></div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <p className="text-gray-400 font-semibold mb-6 tracking-wide text-sm md:text-base uppercase tracking-widest">
            Más que una consultoría, somos tu socio estratégico
          </p>
          
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
            Creamos <span className="relative whitespace-nowrap">
              <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Sinergia</span>
              {/* Fake drawn underline */}
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-blue-600" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 2" stroke="currentColor" strokeWidth="3" fill="none" />
              </svg>
            </span> <br className="hidden md:block"/>para Escalar tu Visión
          </h1>
          
          <p className="text-gray-300 max-w-3xl mx-auto text-lg md:text-xl mb-12">
            Integramos equipos, optimizamos procesos y desarrollamos alianzas estratégicas para llevar tu negocio al siguiente nivel operativo y comercial mediante un <span className="text-white font-semibold underline decoration-gray-500 underline-offset-4">Ecosistema Colaborativo</span>.
          </p>

          <div className="mb-6">
            <p className="font-bold text-lg mb-4">PASO 1: <span className="text-blue-400">DESCUBRE NUESTRA METODOLOGÍA</span></p>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-blue-600 to-transparent mx-auto mb-8"></div>
          </div>

          {/* Video Placeholder */}
          <div className="relative max-w-4xl mx-auto rounded-2xl overflow-hidden border border-gray-800 shadow-2xl shadow-blue-900/20 group cursor-pointer aspect-video bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
            {/* Fake video background image (using gradient for now) */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80')] opacity-30 mix-blend-overlay bg-cover bg-center"></div>
            
            {/* Play Button */}
            <div className="relative z-10 w-20 h-20 bg-blue-600/90 rounded-full flex items-center justify-center transition-transform group-hover:scale-110 shadow-[0_0_30px_rgba(37,99,235,0.5)]">
               <Play size={32} className="text-white ml-2" fill="currentColor" />
            </div>

            {/* Time badge */}
            <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-md text-white font-mono text-sm font-bold border border-white/10">
              03:34
            </div>
          </div>
        </div>
      </section>

      {/* --- STEPS SECTION --- */}
      <section className="bg-[#0a0520] py-24 px-4 border-t border-gray-800/50">
        <div className="max-w-6xl mx-auto">
          
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Nuestro Paso A Paso Para Escalar Tu Negocio</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Creamos El Sistema Perfecto Para Que Puedas Estar Tranquilo Consiguiendo Nuevos Clientes Premium Todos Los Meses.
            </p>
          </div>

          {/* TABS / BUTTONS - Nueva funcionalidad solicitada */}
          <div className="flex flex-wrap justify-center gap-3 md:gap-6 mb-20">
            {stepsData.map((tab, index) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(index)}
                className={`px-6 py-3 rounded-full text-sm md:text-base font-semibold transition-all duration-300 ${
                  activeTab === index 
                    ? 'bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)] scale-105' 
                    : 'bg-transparent text-gray-400 border border-gray-700 hover:border-gray-500 hover:text-gray-200'
                }`}
              >
                {tab.buttonLabel}
              </button>
            ))}
          </div>

          {/* CONTENT AREA FOR ACTIVE TAB */}
          <div className="space-y-24 md:space-y-32">
            {stepsData[activeTab].steps.map((step, index) => {
              // Alternar la posición de la imagen (izquierda o derecha)
              const isEven = index % 2 === 0;

              return (
                <AnimatedStep key={step.number} index={index} activeTab={activeTab}>
                  <div 
                    className={`flex flex-col md:flex-row items-center gap-12 md:gap-24 ${isEven ? '' : 'md:flex-row-reverse'}`}
                  >
                    
                    {/* Text Content */}
                    <div className="w-full md:w-1/2 space-y-4 text-center md:text-left">
                      <h3 className="text-2xl md:text-3xl font-bold text-white leading-snug">
                        <span className="text-blue-500">{step.number}.</span> {step.title}
                      </h3>
                      <p className="text-gray-400 text-lg leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    {/* Visual Content (Purple Box) */}
                    <div className="w-full md:w-1/2">
                      <div className="bg-[#3921b3] p-6 md:p-10 rounded-2xl shadow-2xl relative group overflow-hidden border border-[#4a32c4]">
                        {/* Decorative elements */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full -z-0"></div>
                        <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-black/10 rounded-full blur-xl"></div>
                        
                        {/* Mockup Container */}
                        <div className="relative z-10 flex items-center justify-center transform group-hover:scale-[1.02] transition-transform duration-500">
                          {/* Render the specific visual component for this step */}
                          {step.visual}
                        </div>

                        {/* Small decorative indicator like in the screenshot */}
                        {!isEven && (
                           <div className="absolute -bottom-12 md:-right-12 text-sm text-gray-500/50 italic hidden md:flex items-center gap-2">
                             <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" className="text-gray-600 -rotate-45">
                               <path d="M5 12h14M12 5l7 7-7 7"/>
                             </svg>
                             Visualización referencial
                           </div>
                        )}
                      </div>
                    </div>

                  </div>
                </AnimatedStep>
              );
            })}
          </div>

        </div>
      </section>

      {/* --- FULL FOOTER --- */}
      <footer className="bg-[#050214] pt-20 pb-10 border-t border-gray-900">
        <div className="max-w-6xl mx-auto px-4">
          
          {/* Top CTA area */}
          <div className="text-center mb-16 pb-16 border-b border-gray-800/50">
            <h3 className="text-3xl md:text-4xl font-bold mb-6">¿Listo para crear Sinergia juntos?</h3>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto text-lg">Únete a la red de empresas que ya están transformando su manera de operar, escalar y colaborar en el mercado actual.</p>
            <button className="bg-white text-black font-bold py-4 px-8 rounded-full hover:bg-gray-200 transition-colors inline-flex items-center gap-2">
              Agendar mi llamada de análisis <ArrowRight size={20} />
            </button>
          </div>

          {/* Footer Links Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Column 1: Brand */}
            <div className="col-span-1 md:col-span-1">
              <h4 className="text-2xl font-bold text-white tracking-tight mb-4">SINERGIA<span className="text-blue-500">.</span></h4>
              <p className="text-gray-500 text-sm leading-relaxed">
                Desarrollamos ecosistemas empresariales de alto rendimiento a través de alianzas estratégicas, tecnología y optimización de procesos.
              </p>
            </div>
            
            {/* Column 2: Navigation */}
            <div>
              <h5 className="font-semibold text-white mb-4">Navegación</h5>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><a href="#" className="hover:text-blue-400 transition-colors inline-block">Inicio</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors inline-block">Nuestra Metodología</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors inline-block">Casos de Éxito</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors inline-block">Sobre Nosotros</a></li>
              </ul>
            </div>

            {/* Column 3: Legal */}
            <div>
              <h5 className="font-semibold text-white mb-4">Legal</h5>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><a href="#" className="hover:text-blue-400 transition-colors inline-block">Términos y Condiciones</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors inline-block">Política de Privacidad</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors inline-block">Aviso Legal</a></li>
              </ul>
            </div>

            {/* Column 4: Socials */}
            <div>
              <h5 className="font-semibold text-white mb-4">Conecta</h5>
              <div className="flex gap-4">
                {/* Facebook icon */}
                <a href="#" className="w-10 h-10 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:border-blue-500 hover:bg-blue-600/10 transition-all group">
                  <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
                </a>
                {/* Instagram icon */}
                <a href="#" className="w-10 h-10 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:border-pink-500 hover:bg-pink-600/10 transition-all group">
                  <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" /></svg>
                </a>
                {/* Twitter / X icon */}
                <a href="#" className="w-10 h-10 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-400 hover:bg-gray-600/20 transition-all group">
                  <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
                </a>
              </div>
            </div>
          </div>

          {/* Copyright Bottom Bar */}
          <div className="pt-8 border-t border-gray-800/50 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
            <p>© {new Date().getFullYear()} Sinergia. Todos los derechos reservados.</p>
            <p className="mt-2 md:mt-0">Diseñado para escalar con propósito.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
