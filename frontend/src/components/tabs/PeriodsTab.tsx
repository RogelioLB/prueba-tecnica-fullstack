import { useMemo } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { CampaignDetail } from '../../types/campaign';

interface PeriodsTabProps {
    campaign: CampaignDetail;
}

export default function PeriodsTab({ campaign }: PeriodsTabProps) {
    const data = useMemo(() => {
        if (!campaign.periods) return [];
        return [...campaign.periods].sort((a, b) => a.period.localeCompare(b.period));
    }, [campaign]);

    return (
        <div className="space-y-6">
            {/* Chart */}
            <div className="chart-card chart-card--tall">
                <h4 className="chart-card__title">Evolución Temporal de Impactos</h4>
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorPersons" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.1} />
                                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorVehicles" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.1} />
                                <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <XAxis dataKey="period" />
                        <YAxis />
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <Tooltip />
                        <Legend />
                        <Area type="monotone" dataKey="impactos_periodo_personas" stroke="#3B82F6" fillOpacity={1} fill="url(#colorPersons)" name="Personas" isAnimationActive={false} />
                        <Area type="monotone" dataKey="impactos_periodo_vehiculos" stroke="#8B5CF6" fillOpacity={1} fill="url(#colorVehicles)" name="Vehículos" isAnimationActive={false} />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            {/* Table */}
            <div className="bg-white border border-gray-100 rounded-lg overflow-hidden shadow-sm">
                <h4 className="p-4 font-semibold border-b bg-gray-50 text-gray-700">Detalle de Períodos</h4>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                            <tr>
                                <th className="px-6 py-3">Período</th>
                                <th className="px-6 py-3 text-right">Imp. Personas</th>
                                <th className="px-6 py-3 text-right">Imp. Vehículos</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((period) => (
                                <tr key={period.id} className="bg-white border-b hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                                        {period.period}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        {new Intl.NumberFormat('es-MX').format(period.impactos_periodo_personas || 0)}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        {new Intl.NumberFormat('es-MX').format(period.impactos_periodo_vehiculos || 0)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
