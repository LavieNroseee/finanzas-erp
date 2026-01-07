import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, 
  Wallet, 
  Receipt, 
  Users, 
  Scale, 
  Menu, 
  FileSpreadsheet,
  BarChart3,
  PieChart as PieChartIcon,
  Layers,
  Filter,
  User,
  TrendingDown,
  FileText,
  Calendar,
  Database,
  Coins,
  ClipboardList,
  Search,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Building2,
  Briefcase,
  Upload,
  RefreshCw,
  X,
  ChevronDown,
  DollarSign,
  TrendingUp,
  Activity,
  Percent,
  Calculator
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  Cell,
  PieChart, 
  Pie,
  LineChart, 
  Line,
  AreaChart, 
  Area
} from 'recharts';

// --- UTILIDADES ---

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' }).format(amount);
};

const parseDate = (dateStr) => {
  if (!dateStr) return new Date();
  const parts = dateStr.split('/');
  if (parts.length === 3) {
    return new Date(parts[2], parts[1] - 1, parts[0]);
  }
  return new Date();
};

const calculateDaysOverdue = (vctoStr) => {
  const vcto = parseDate(vctoStr);
  const today = new Date();
  const diffTime = today - vcto;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
  return diffDays;
};

const getAgingBucket = (days) => {
  if (days <= 0) return 'Por Vencer';
  if (days <= 30) return '1-30 Días';
  if (days <= 60) return '31-60 Días';
  if (days <= 90) return '61-90 Días';
  return '+90 Días';
};

// --- DATA INICIAL ---

const INITIAL_CXC = [
  { id: '1', ruc: '20512780114', entidad: 'CICSA PERU S.A.C.', doc: 'FT E001-368', emision: '24/11/2025', vcto: '24/12/2025', mon: 'MN', saldo: 14486.00, categoria: 'clientes', proyectoId: 2 },
  { id: '2', ruc: '20512780114', entidad: 'CICSA PERU S.A.C.', doc: 'FT E001-369', emision: '24/11/2025', vcto: '24/12/2025', mon: 'MN', saldo: 14953.00, categoria: 'clientes', proyectoId: 2 },
  { id: '3', ruc: '20605977406', entidad: 'WOW TEL S.A.C.', doc: 'FT E001-337', emision: '01/12/2025', vcto: '31/12/2025', mon: 'MN', saldo: 18535.00, categoria: 'clientes', proyectoId: 1 },
  { id: '4', ruc: '20603455151', entidad: 'SUPLEXA S.A.C.', doc: 'FT E001-13', emision: '29/10/2025', vcto: '29/11/2025', mon: 'MN', saldo: 100718.31, categoria: 'clientes', proyectoId: 3 },
  { id: 'P1', ruc: '43551067', entidad: 'MORAN GONZAGA WUGSSY', doc: 'PL 02-2025', emision: '23/02/2025', vcto: '23/02/2025', mon: 'MN', saldo: 1000.00, categoria: 'personal', proyectoId: null },
  { id: 'G1', ruc: '20602253873', entidad: 'PRIMUS CAPITAL PERU', doc: 'FT E001-344', emision: '28/06/2025', vcto: '29/12/2025', mon: 'MN', saldo: 1179.04, categoria: 'garantias', proyectoId: null },
];

const INITIAL_CXP = [
  { id: '201', ruc: '10023922873', entidad: 'SUCASACA GONZALES MA', doc: 'E001-184', emision: '28/02/2025', vcto: '28/02/2025', mon: 'MN', saldo: 152.50, categoria: 'proveedores' },
  { id: '202', ruc: '10178471363', entidad: 'CRUZADO RIOS FREDDY', doc: 'F001-58750', emision: '27/01/2025', vcto: '01/02/2025', mon: 'MN', saldo: 2450.00, categoria: 'proveedores' },
  { id: '301', ruc: '43203822', entidad: 'VALLEJOS VILCA MARCO', doc: 'VR 082025', emision: '31/07/2025', vcto: '31/07/2025', mon: 'MN', saldo: 2184.86, categoria: 'personal' },
  { id: 'I1', ruc: '20131312955', entidad: 'SUNAT - TESORO PUBLICO', doc: 'IGV-NOV25', emision: '15/12/2025', vcto: '20/12/2025', mon: 'MN', saldo: 4500.00, categoria: 'impuestos' },
];

const INITIAL_PROYECTOS = [
  { id: 1, nombre: 'Instalación Fibra Óptica - Zona Norte', cliente: 'WOW TEL', presupuesto: 150000, gastado: 95000, avance: 65, estado: 'En Ejecución', etapa: 2 },
  { id: 2, nombre: 'Mantenimiento Preventivo Sedes', cliente: 'CICSA', presupuesto: 45000, gastado: 42000, avance: 90, estado: 'Cierre', etapa: 4 },
  { id: 3, nombre: 'Despliegue Red 5G - Fase 1', cliente: 'Claro', presupuesto: 280000, gastado: 120000, avance: 40, estado: 'En Ejecución', etapa: 2 },
  { id: 4, nombre: 'Ampliación Troncal Sur', cliente: 'Internexa', presupuesto: 95000, gastado: 0, avance: 0, estado: 'Sin Iniciar', etapa: 0 },
  { id: 5, nombre: 'Estudio de Suelos - Proyecto Minero', cliente: 'Antamina', presupuesto: 35000, gastado: 35000, avance: 100, estado: 'Cerrado', etapa: 8 },
];

// --- COMPONENTES UI ---

const StatCard = ({ title, amount, subtitle, icon: Icon, colorClass, trend, onClick }) => (
  <div 
    onClick={onClick}
    className={`bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-200 cursor-pointer group relative overflow-hidden`}
  >
    <div className={`absolute top-0 right-0 p-2 opacity-5 group-hover:opacity-10 transition-opacity ${colorClass.replace('bg-', 'text-')}`}>
      <Icon size={80} />
    </div>
    <div className="flex justify-between items-start mb-4 relative z-10">
      <div>
        <p className="text-gray-500 text-xs font-bold uppercase tracking-wide mb-1">{title}</p>
        <h3 className="text-2xl font-black text-gray-800 tracking-tight">{amount}</h3>
        {subtitle && (
          <p className="text-xs text-gray-500 mt-2 flex items-center gap-1 font-medium">
            {trend === 'up' && <TrendingUp size={14} className="text-emerald-500" />}
            {trend === 'down' && <TrendingDown size={14} className="text-rose-500" />}
            {subtitle}
          </p>
        )}
      </div>
      <div className={`p-3 rounded-xl ${colorClass} bg-opacity-10 shadow-sm`}>
        <Icon size={24} className={colorClass.replace('bg-', 'text-')} />
      </div>
    </div>
  </div>
);

const SectionHeader = ({ title, subtitle, icon: Icon, actions }) => (
  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
    <div>
      <h2 className="text-2xl font-black text-gray-800 flex items-center gap-3">
        {Icon && <div className="p-2 bg-white rounded-lg shadow-sm border border-gray-100"><Icon size={24} className="text-blue-600"/></div>}
        {title}
      </h2>
      <p className="text-gray-500 mt-1 ml-1 text-sm font-medium">{subtitle}</p>
    </div>
    {actions && <div className="flex items-center gap-2">{actions}</div>}
  </div>
);

const EmptyState = ({ message, icon: Icon }) => (
  <div className="flex flex-col items-center justify-center py-20 text-gray-400 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50/50">
    <div className="bg-white p-4 rounded-full mb-4 shadow-sm">
      <Icon size={32} className="text-gray-300" />
    </div>
    <h3 className="text-lg font-medium text-gray-600">{message}</h3>
    <p className="text-sm">Carga datos o ajusta los filtros para visualizar información.</p>
  </div>
);

// --- DASHBOARD ---

const DashboardMacro = ({ dataCxC, dataCxP, navigateTo }) => {
  const totalCxC = dataCxC.reduce((sum, i) => sum + i.saldo, 0);
  const totalCxP = dataCxP.reduce((sum, i) => sum + i.saldo, 0);
  const ratioLiquidez = totalCxP > 0 ? (totalCxC / totalCxP).toFixed(2) : 'N/A';
  
  const dataVentasAnual = [
    { mes: 'Ene', a2024: 40000, a2025: 45000 }, { mes: 'Feb', a2024: 35000, a2025: 48000 },
    { mes: 'Mar', a2024: 50000, a2025: 52000 }, { mes: 'Abr', a2024: 48000, a2025: 58000 },
    { mes: 'May', a2024: 52000, a2025: 60000 }, { mes: 'Jun', a2024: 55000, a2025: 59000 },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <SectionHeader title="Visión General" subtitle="Resumen ejecutivo y estado financiero macro" icon={LayoutDashboard} />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Facturación Anual" amount={formatCurrency(685000)} subtitle="+12% vs año anterior" icon={TrendingUp} colorClass="bg-emerald-600 text-white" trend="up" />
        <StatCard title="Cobranza Total" amount={formatCurrency(totalCxC)} subtitle="Ver cartera de clientes" icon={ArrowDownRight} colorClass="bg-blue-600 text-white" onClick={() => navigateTo('cxc')} />
        <StatCard title="Pagos Pendientes" amount={formatCurrency(totalCxP)} subtitle="Ver obligaciones" icon={ArrowUpRight} colorClass="bg-rose-600 text-white" onClick={() => navigateTo('cxp')} />
        <StatCard title="Rentabilidad" amount="28.5%" subtitle="Margen promedio" icon={Activity} colorClass="bg-violet-600 text-white" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm lg:col-span-2">
          <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
            <BarChart3 size={18} className="text-blue-500" /> Comparativo Ventas 2024 vs 2025
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dataVentasAnual}>
                <defs>
                  <linearGradient id="color2025" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="mes" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} tickFormatter={(val) => `S/ ${val/1000}k`} />
                <Tooltip formatter={(value) => formatCurrency(value)} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                <Area type="monotone" dataKey="a2024" name="Año 2024" stroke="#94a3b8" fill="none" strokeDasharray="5 5" strokeWidth={2} />
                <Area type="monotone" dataKey="a2025" name="Año 2025" stroke="#3b82f6" fill="url(#color2025)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><Scale size={18} className="text-violet-500" /> Salud Financiera</h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-1"><span className="text-gray-500">Cobranza vs Pagos</span><span className="font-bold text-gray-800">{ratioLiquidez}</span></div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="bg-emerald-500 h-2 rounded-full" style={{ width: `${Math.min(ratioLiquidez * 50, 100)}%` }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1"><span className="text-gray-500">Ratio Endeudamiento</span><span className="font-bold text-gray-800">42%</span></div>
                <div className="w-full bg-gray-100 rounded-full h-2"><div className="bg-amber-500 h-2 rounded-full" style={{ width: '42%' }}></div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- MODULO DE DETALLE (OPERACIONES) ---

const ModuleDetail = ({ title, type, data, categories, initialCategory = 'all', proyectsData = [] }) => {
  const [activeCat, setActiveCat] = useState(initialCategory);
  const [selectedEntity, setSelectedEntity] = useState('ALL');
  
  useEffect(() => {
    setActiveCat(initialCategory);
  }, [initialCategory]);

  const categoryData = useMemo(() => {
    if (activeCat === 'all') return data;
    return data.filter(item => item.categoria === activeCat);
  }, [data, activeCat]);

  const uniqueEntities = useMemo(() => {
    const entities = [...new Set(categoryData.map(item => item.entidad))];
    return entities.sort();
  }, [categoryData]);

  const filteredData = useMemo(() => {
    if (selectedEntity === 'ALL') return categoryData;
    return categoryData.filter(item => item.entidad === selectedEntity);
  }, [categoryData, selectedEntity]);

  const agingData = useMemo(() => {
    const buckets = { 'Por Vencer': 0, '1-30 Días': 0, '31-60 Días': 0, '61-90 Días': 0, '+90 Días': 0 };
    filteredData.forEach(item => {
      const days = calculateDaysOverdue(item.vcto);
      buckets[getAgingBucket(days)] += item.saldo;
    });
    return Object.entries(buckets).map(([name, value]) => ({ name, value })).filter(i => i.value > 0);
  }, [filteredData]);

  const analytics = useMemo(() => {
    let vencido = 0;
    let porVencer = 0;
    filteredData.forEach(item => {
      if (calculateDaysOverdue(item.vcto) > 0) {
        vencido += item.saldo;
      } else {
        porVencer += item.saldo;
      }
    });
    return { vencido, porVencer };
  }, [filteredData]);

  // --- Nueva Lógica: Desglose por Proyecto ---
  const projectBreakdown = useMemo(() => {
    if (type !== 'cxc') return null;
    
    const breakdown = { vencido: {}, porVencer: {} };
    
    filteredData.forEach(item => {
      const isVencido = calculateDaysOverdue(item.vcto) > 0;
      const project = proyectsData.find(p => p.id === item.proyectoId);
      const projectName = project ? project.nombre : 'Sin Proyecto Asignado';
      
      const target = isVencido ? breakdown.vencido : breakdown.porVencer;
      if (!target[projectName]) target[projectName] = 0;
      target[projectName] += item.saldo;
    });
    
    return breakdown;
  }, [filteredData, proyectsData, type]);

  const totalModule = filteredData.reduce((acc, item) => acc + item.saldo, 0);
  const COLORS_AGING = ['#10b981', '#facc15', '#f97316', '#ef4444', '#7f1d1d'];

  // --- Ratios Financieros (Sidebar) ---
  const FinancialRatiosSidebar = () => {
    if (type === 'cxc') {
      const ventasAnualesEst = 685000;
      const rotacionCartera = (ventasAnualesEst / (totalModule || 1)).toFixed(2);
      const periodoCobro = (360 / (rotacionCartera || 1)).toFixed(0);
      const porcentajeVencido = ((analytics.vencido / (totalModule || 1)) * 100).toFixed(1);

      return (
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 h-full">
          <h4 className="font-bold text-slate-800 text-xs uppercase tracking-widest mb-4 flex items-center gap-2">
            <Calculator size={14} className="text-blue-600"/> Ratios de Cobranza
          </h4>
          <div className="space-y-4">
            <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
              <p className="text-[10px] font-bold text-slate-400 uppercase">Rotación de Cartera</p>
              <p className="text-lg font-black text-slate-800">{rotacionCartera} <span className="text-[10px] font-normal text-slate-400">veces</span></p>
            </div>
            <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
              <p className="text-[10px] font-bold text-slate-400 uppercase">Periodo Prom. Cobro</p>
              <p className="text-lg font-black text-slate-800">{periodoCobro} <span className="text-[10px] font-normal text-slate-400">días</span></p>
            </div>
            <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
              <p className="text-[10px] font-bold text-slate-400 uppercase">% Cartera Vencida</p>
              <div className="flex items-center justify-between">
                <p className="text-lg font-black text-rose-600">{porcentajeVencido}%</p>
                <div className="w-16 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                   <div className="bg-rose-500 h-full" style={{width: `${porcentajeVencido}%`}} />
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    } else {
      const comprasAnualesEst = 420000;
      const rotacionPagos = (comprasAnualesEst / (totalModule || 1)).toFixed(2);
      const periodoPagos = (360 / (rotacionPagos || 1)).toFixed(0);
      const razonEndeudamiento = "0.42"; 

      return (
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 h-full">
          <h4 className="font-bold text-slate-800 text-xs uppercase tracking-widest mb-4 flex items-center gap-2">
            <Calculator size={14} className="text-rose-600"/> Ratios de Pago
          </h4>
          <div className="space-y-4">
            <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
              <p className="text-[10px] font-bold text-slate-400 uppercase">Periodo Prom. Pago</p>
              <p className="text-lg font-black text-slate-800">{periodoPagos} <span className="text-[10px] font-normal text-slate-400">días</span></p>
            </div>
            <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
              <p className="text-[10px] font-bold text-slate-400 uppercase">Rotación de Cuentas x Pagar</p>
              <p className="text-lg font-black text-slate-800">{rotacionPagos} <span className="text-[10px] font-normal text-slate-400">veces</span></p>
            </div>
            <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
              <p className="text-[10px] font-bold text-slate-400 uppercase">Razon Endeudamiento</p>
              <p className="text-lg font-black text-slate-800">{razonEndeudamiento}</p>
              <div className="w-full bg-slate-100 h-1.5 rounded-full mt-1 overflow-hidden">
                   <div className="bg-amber-500 h-full" style={{width: `42%`}} />
                </div>
            </div>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <SectionHeader 
        title={title} 
        subtitle={`Filtro actual: ${categories.find(c => c.id === activeCat)?.label || 'Todo'}`}
        icon={type === 'cxc' ? ArrowDownRight : ArrowUpRight}
        actions={
          <select 
            className="bg-white border border-gray-200 text-sm font-medium text-gray-700 py-2 px-3 rounded-lg focus:outline-none cursor-pointer min-w-[200px] shadow-sm"
            value={selectedEntity}
            onChange={(e) => setSelectedEntity(e.target.value)}
          >
            <option value="ALL">Todas las Entidades</option>
            {uniqueEntities.map(ent => <option key={ent} value={ent}>{ent}</option>)}
          </select>
        }
      />

      <div className="flex items-center gap-1 border-b border-gray-200">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => { setActiveCat(cat.id); setSelectedEntity('ALL'); }}
            className={`px-4 py-2 rounded-t-lg text-sm font-bold transition-all border-b-2 ${activeCat === cat.id ? 'text-blue-600 border-blue-600 bg-blue-50/50' : 'text-gray-400 border-transparent hover:text-gray-600'}`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
             <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-center">
                <div className="text-center">
                  <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mb-1">{type === 'cxc' ? 'Cobranza Total' : 'Pagos Pendientes'}</p>
                  <h3 className="text-2xl font-black text-slate-800">{formatCurrency(totalModule)}</h3>
                </div>
             </div>

             {type === 'cxc' ? (
               <>
                <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex flex-col border-l-4 border-l-rose-500">
                  <div className="text-center mb-3">
                    <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mb-1">Cartera Vencida</p>
                    <h3 className="text-xl font-black text-rose-600">{formatCurrency(analytics.vencido)}</h3>
                  </div>
                  {/* Desglose de Proyectos Vencidos */}
                  <div className="space-y-2 mt-2 border-t border-gray-50 pt-2">
                    {Object.entries(projectBreakdown?.vencido || {}).map(([name, val], i) => (
                      <div key={i} className="flex justify-between items-center text-[9px]">
                        <span className="text-gray-500 font-medium truncate max-w-[120px]">{name}</span>
                        <span className="text-rose-600 font-bold">{formatCurrency(val)}</span>
                      </div>
                    ))}
                    {Object.keys(projectBreakdown?.vencido || {}).length === 0 && (
                      <p className="text-[9px] text-gray-400 text-center italic">Sin montos vencidos</p>
                    )}
                  </div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex flex-col border-l-4 border-l-emerald-500">
                  <div className="text-center mb-3">
                    <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mb-1">Cartera por Vencer</p>
                    <h3 className="text-xl font-black text-emerald-600">{formatCurrency(analytics.porVencer)}</h3>
                  </div>
                  {/* Desglose de Proyectos por Vencer */}
                  <div className="space-y-2 mt-2 border-t border-gray-50 pt-2">
                    {Object.entries(projectBreakdown?.porVencer || {}).map(([name, val], i) => (
                      <div key={i} className="flex justify-between items-center text-[9px]">
                        <span className="text-gray-500 font-medium truncate max-w-[120px]">{name}</span>
                        <span className="text-emerald-600 font-bold">{formatCurrency(val)}</span>
                      </div>
                    ))}
                    {Object.keys(projectBreakdown?.porVencer || {}).length === 0 && (
                      <p className="text-[9px] text-gray-400 text-center italic">Sin montos por vencer</p>
                    )}
                  </div>
                </div>
               </>
             ) : (
               <div className="lg:col-span-2 bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-center">
                 <p className="text-gray-400 italic text-xs font-medium">Resumen de cumplimiento de obligaciones financieras</p>
               </div>
             )}
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              {filteredData.length > 0 ? (
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-50 text-gray-500 uppercase text-[10px] font-bold">
                    <tr>
                      <th className="px-6 py-4">Entidad</th>
                      <th className="px-6 py-4">Doc.</th>
                      <th className="px-6 py-4">Vencimiento</th>
                      <th className="px-6 py-4 text-center">Días</th>
                      <th className="px-6 py-4 text-right">Saldo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredData.map((row, idx) => {
                      const days = calculateDaysOverdue(row.vcto);
                      return (
                        <tr key={idx} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-4 font-bold text-gray-800">{row.entidad}<div className="text-[10px] text-gray-400 font-normal">{row.ruc}</div></td>
                          <td className="px-6 py-4 text-gray-600">{row.doc}</td>
                          <td className="px-6 py-4 text-gray-500">{row.vcto}</td>
                          <td className="px-6 py-4 text-center">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-black ${days > 0 ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'}`}>
                              {days > 0 ? `+${days}` : days}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right font-black text-gray-700">{formatCurrency(row.saldo)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              ) : <EmptyState message="No se encontraron registros" icon={Search} />}
            </div>
          </div>

          {/* CUADRO: PROYECTOS EN EJECUCIÓN (Solo visible en Cobranza > Clientes) */}
          {type === 'cxc' && (activeCat === 'clientes' || activeCat === 'all') && proyectsData.length > 0 && (
            <div className="mt-8 animate-in fade-in duration-700">
              <h4 className="font-black text-gray-800 mb-4 text-sm flex items-center gap-2">
                <Briefcase size={18} className="text-blue-600" /> 
                Proyectos Relacionados en Ejecución
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {proyectsData.filter(p => p.estado === 'En Ejecución').map(p => (
                  <div key={p.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:border-blue-200 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[10px] font-bold bg-blue-50 text-blue-600 px-2 py-0.5 rounded uppercase tracking-tighter">
                        {p.cliente}
                      </span>
                      <div className="flex items-center gap-1 text-[10px] font-black text-emerald-600">
                        <Activity size={12} /> {p.avance}%
                      </div>
                    </div>
                    <h5 className="text-xs font-bold text-gray-700 mb-3 truncate">{p.nombre}</h5>
                    <div className="flex justify-between items-end">
                      <div className="text-[10px] text-gray-400">Presupuesto: <span className="font-bold text-gray-600">{formatCurrency(p.presupuesto)}</span></div>
                      <div className="w-24 bg-gray-100 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-blue-600 h-full" style={{ width: `${p.avance}%` }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="w-full lg:w-72 space-y-6">
          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
             <h4 className="font-bold text-gray-800 mb-2 text-[10px] uppercase tracking-widest">Antigüedad Cartera</h4>
             <div className="h-40">
               <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                   <Pie data={agingData} cx="50%" cy="50%" innerRadius={35} outerRadius={60} dataKey="value" paddingAngle={5}>
                     {agingData.map((e, i) => <Cell key={i} fill={COLORS_AGING[i % COLORS_AGING.length]} />)}
                   </Pie>
                   <Tooltip formatter={(val) => formatCurrency(val)} />
                 </PieChart>
               </ResponsiveContainer>
             </div>
             <div className="grid grid-cols-2 gap-2 mt-4">
                {agingData.map((e, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{backgroundColor: COLORS_AGING[i]}} />
                    <span className="text-[10px] text-gray-500 truncate">{e.name}</span>
                  </div>
                ))}
             </div>
          </div>

          <FinancialRatiosSidebar />
        </aside>
      </div>
    </div>
  );
};

// --- APP PRINCIPAL ---

const App = () => {
  const [activeTab, setActiveTab] = useState('macro'); 
  const [activeSubTab, setActiveSubTab] = useState('all'); 
  const [isUploaderOpen, setIsUploaderOpen] = useState(false);
  
  const [dataCxC] = useState(INITIAL_CXC);
  const [dataCxP] = useState(INITIAL_CXP);
  const [dataProyectos] = useState(INITIAL_PROYECTOS);

  // --- Lógica para el gráfico de Etapas de Proyectos ---
  const etapasLabels = [
    "(0) Sin Iniciar",
    "(1) Iniciado",
    "(2) Construcción/Ejecución",
    "(3) Terminado",
    "(4) Realización de Entregables",
    "(5) Envio de Entregables",
    "(6) Validación x Cliente",
    "(7) Emisión de Factura",
    "(8) Cerrado",
    "(9) Desestimado"
  ];

  const dataEtapas = useMemo(() => {
    const counts = Array(10).fill(0);
    dataProyectos.forEach(p => {
      if (p.etapa !== undefined && p.etapa >= 0 && p.etapa <= 9) {
        counts[p.etapa]++;
      }
    });
    return etapasLabels.map((label, index) => ({
      etapa: label,
      cantidad: counts[index]
    }));
  }, [dataProyectos]);

  const NavItem = ({ id, subId = 'all', label, icon: Icon, isActive }) => (
    <button
      onClick={() => { setActiveTab(id); setActiveSubTab(subId); }}
      className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
        isActive 
          ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }`}
    >
      <Icon size={18} />
      {label}
    </button>
  );

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans overflow-hidden">
      <aside className="w-64 bg-[#0f172a] text-white flex flex-col shadow-xl z-20 hidden lg:flex">
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-tr from-blue-600 to-indigo-500 p-2 rounded-lg"><TrendingDown size={20} /></div>
            <h1 className="font-bold text-lg tracking-tight">FINANZAS ERP</h1>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 mt-4">
          <div className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Principal</div>
          <NavItem id="macro" label="Resumen / Macro" icon={LayoutDashboard} isActive={activeTab === 'macro'} />
          <NavItem id="proyectos" label="Control Proyectos" icon={Briefcase} isActive={activeTab === 'proyectos'} />
          
          <div className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 mt-8">Operaciones</div>
          <NavItem id="cxc" label="Cobranza" icon={ArrowDownRight} isActive={activeTab === 'cxc' && activeSubTab === 'all'} />
          <NavItem id="cxp" label="Pagos" icon={ArrowUpRight} isActive={activeTab === 'cxp' && activeSubTab === 'all'} />
          <NavItem id="cxp" subId="impuestos" label="Impuestos" icon={FileText} isActive={activeTab === 'cxp' && activeSubTab === 'impuestos'} />
          <NavItem id="personal" subId="personal" label="Personal" icon={Users} isActive={activeTab === 'personal'} />
        </nav>

        <div className="p-4 border-t border-slate-800">
           <button onClick={() => setIsUploaderOpen(true)} className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-2 border border-slate-700">
             <Upload size={14} /> Importar CSV
           </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shadow-sm z-10">
          <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">{activeTab === 'cxc' ? 'Cobranza' : activeTab === 'cxp' ? 'Pagos' : activeTab}</div>
          <div className="flex items-center gap-4">
             <div className="text-xs text-slate-400 font-medium">Actualizado: {new Date().toLocaleTimeString()}</div>
             <div className="h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-xs shadow-md">AD</div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'macro' && <DashboardMacro dataCxC={dataCxC} dataCxP={dataCxP} navigateTo={setActiveTab} />}
            
            {activeTab === 'cxc' && (
              <ModuleDetail 
                title="Cobranza Total" 
                type="cxc" 
                data={dataCxC}
                initialCategory={activeSubTab}
                proyectsData={dataProyectos}
                categories={[
                  { id: 'all', label: 'Todo' },
                  { id: 'clientes', label: 'Clientes' },
                  { id: 'personal', label: 'Préstamos' },
                  { id: 'garantias', label: 'Garantías' }
                ]}
              />
            )}
            
            {activeTab === 'cxp' && (
              <ModuleDetail 
                title="Cuentas por Pagar" 
                type="cxp" 
                data={dataCxP}
                initialCategory={activeSubTab}
                categories={[
                  { id: 'all', label: 'Todo' },
                  { id: 'proveedores', label: 'Proveedores' },
                  { id: 'personal', label: 'Rendiciones' },
                  { id: 'impuestos', label: 'Impuestos' }
                ]}
              />
            )}

            {activeTab === 'personal' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <ModuleDetail 
                  title="Personal (Cobranza)" 
                  type="cxc" 
                  data={dataCxC}
                  initialCategory="personal"
                  categories={[{ id: 'personal', label: 'Préstamos / Adelantos' }]}
                />
                <ModuleDetail 
                  title="Personal (Pagos)" 
                  type="cxp" 
                  data={dataCxP}
                  initialCategory="personal"
                  categories={[{ id: 'personal', label: 'Rendiciones x Pagar' }]}
                />
              </div>
            )}
            
            {activeTab === 'proyectos' && (
              <div className="space-y-8 animate-in fade-in duration-500">
                <SectionHeader title="Control de Proyectos" subtitle="Seguimiento operativo y financiero de obras" icon={Briefcase} />
                
                {/* Cuadricula superior original de proyectos */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {dataProyectos.map(p => (
                    <div key={p.id} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                      <div className="flex justify-between items-start mb-4">
                        <span className="text-[10px] font-bold bg-blue-50 text-blue-600 px-2 py-1 rounded-full">{p.cliente}</span>
                        <Activity size={16} className="text-slate-300" />
                      </div>
                      <h3 className="font-bold text-slate-800 text-sm mb-4 h-10 line-clamp-2">{p.nombre}</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between text-xs"><span className="text-slate-400">Presupuesto</span><span className="font-bold">{formatCurrency(p.presupuesto)}</span></div>
                        <div className="flex justify-between text-xs"><span className="text-slate-400">Ejecutado</span><span className="font-bold text-rose-600">{formatCurrency(p.gastado)}</span></div>
                        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-600" style={{width: `${p.avance}%`}} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* GRÁFICO: CANTIDAD DE PROYECTOS POR ETAPA */}
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm mt-8">
                  <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
                    <BarChart3 size={18} className="text-indigo-600" /> 
                    Cantidad de Proyectos por Etapa Operativa
                  </h3>
                  <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={dataEtapas} layout="vertical" margin={{ left: 100, right: 30 }}>
                        <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                        <XAxis type="number" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} />
                        <YAxis 
                          dataKey="etapa" 
                          type="category" 
                          axisLine={false} 
                          tickLine={false} 
                          width={140}
                          tick={{fill: '#64748b', fontSize: 10, fontWeight: 600}} 
                        />
                        <Tooltip 
                          cursor={{fill: '#f8fafc'}}
                          contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} 
                        />
                        <Bar dataKey="cantidad" radius={[0, 4, 4, 0]} barSize={24}>
                          {dataEtapas.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === 2 ? '#3b82f6' : index === 8 ? '#10b981' : '#6366f1'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-4 flex justify-center gap-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    <div className="flex items-center gap-2"><div className="w-3 h-3 bg-blue-500 rounded" /> Ejecución</div>
                    <div className="flex items-center gap-2"><div className="w-3 h-3 bg-emerald-500 rounded" /> Cerrado</div>
                    <div className="flex items-center gap-2"><div className="w-3 h-3 bg-indigo-500 rounded" /> Otros</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;