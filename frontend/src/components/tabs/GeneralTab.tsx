import { useMemo } from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend, BarChart, CartesianGrid, XAxis, YAxis, Bar } from 'recharts';
import { CampaignDetail } from '../../types/campaign';
import { KPICard } from '../CampaignDetail'; // Reutilizaremos o moveremos este componente luego

interface GeneralTabProps {
    campaign: CampaignDetail;
}

const COLORS = ['#0088FE', '#FF8042', '#00C49F', '#FFBB28'];

export default function GeneralTab({ campaign }: GeneralTabProps) {
    const data = useMemo(() => {
        const age = [
            { name: '0-14', value: (campaign.edad_0a14 || 0) * 100 },
            { name: '15-19', value: (campaign.edad_15a19 || 0) * 100 },
            { name: '20-24', value: (campaign.edad_20a24 || 0) * 100 },
            { name: '25-34', value: (campaign.edad_25a34 || 0) * 100 },
            { name: '35-44', value: (campaign.edad_35a44 || 0) * 100 },
            { name: '45-64', value: (campaign.edad_45a64 || 0) * 100 },
            { name: '65+', value: (campaign.edad_65mas || 0) * 100 },
        ];

        const gender = [
            { name: 'Hombres', value: (campaign.hombres || 0) * 100 },
            { name: 'Mujeres', value: (campaign.mujeres || 0) * 100 },
        ];

        const nse = [
            { name: 'AB', value: (campaign.nse_ab || 0) * 100 },
            { name: 'C+', value: (campaign.nse_cmas || 0) * 100 },
            { name: 'C', value: (campaign.nse_c || 0) * 100 },
            { name: 'D+', value: (campaign.nse_dmas || 0) * 100 },
            { name: 'D', value: (campaign.nse_d || 0) * 100 },
            { name: 'E', value: (campaign.nse_e || 0) * 100 },
        ];

        return { age, gender, nse };
    }, [campaign]);

    return (
        <div className="space-y-6">
            {/* KPI Grid */}
            <div className="modal__kpi-grid">
                <KPICard title="Impactos Personas" value={campaign.impactos_personas} modifier="blue" />
                <KPICard title="Impactos Vehículos" value={campaign.impactos_vehiculos} modifier="indigo" />
                <KPICard title="Alcance Total" value={campaign.alcance} modifier="emerald" />
                <KPICard title="Universo ZM" value={campaign.universo_zona_metro} modifier="purple" />
            </div>

            {/* Frecuencias KPI extra */}
            <div className="modal__kpi-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
                <KPICard title="Frecuencia Calculada" value={campaign.frecuencia_calculada} modifier="gray" />
                <KPICard title="Frecuencia Promedio" value={campaign.frecuencia_promedio} modifier="gray" />
            </div>

            <div className="modal__grid-2-col">
                {/* Gender Pie */}
                <div className="chart-card">
                    <h4 className="chart-card__title">Distribución por Género</h4>
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data.gender}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                                isAnimationActive={false}
                            >
                                {data.gender.map((_, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip formatter={(val: number) => `${val.toFixed(1)}%`} />
                            <Legend verticalAlign="bottom" height={36} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                {/* Age Bars */}
                <div className="chart-card">
                    <h4 className="chart-card__title">Distribución por Edad</h4>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data.age} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} />
                            <YAxis axisLine={false} tickLine={false} unit="%" />
                            <Tooltip formatter={(val: number) => `${val.toFixed(1)}%`} />
                            <Bar dataKey="value" fill="#6366F1" radius={[4, 4, 0, 0]} name="Porcentaje" isAnimationActive={false} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* NSE Bars (Nuevo) */}
            <div className="chart-card">
                <h4 className="chart-card__title">Nivel Socioeconómico (NSE)</h4>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.nse} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} />
                        <YAxis axisLine={false} tickLine={false} unit="%" />
                        <Tooltip formatter={(val: number) => `${val.toFixed(1)}%`} />
                        <Bar dataKey="value" fill="#10B981" radius={[4, 4, 0, 0]} name="Porcentaje" isAnimationActive={false} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
