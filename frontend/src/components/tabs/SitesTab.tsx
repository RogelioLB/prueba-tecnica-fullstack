import { useMemo } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { CampaignDetail } from '../../types/campaign';

interface SitesTabProps {
    campaign: CampaignDetail;
}

export default function SitesTab({ campaign }: SitesTabProps) {
    const data = useMemo(() => {
        if (!campaign.sites) return [];
        return [...campaign.sites].sort((a, b) => (b.impactos_mensuales || 0) - (a.impactos_mensuales || 0));
    }, [campaign]);

    const chartData = useMemo(() => {
        return data.slice(0, 10).map(site => ({
            name: `${site.municipio} (${site.codigo_del_sitio})`,
            impactos: site.impactos_mensuales || 0,
            alcance: site.alcance_mensual || 0
        }));
    }, [data]);

    return (
        <div className="space-y-6">
            {/* Chart */}
            <div className="chart-card chart-card--extra-tall">
                <h4 className="chart-card__title">Top 10 Sitios (Impacto Mensual)</h4>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart layout="vertical" data={chartData} margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" />
                        <XAxis type="number" hide />
                        <YAxis type="category" dataKey="name" width={220} tick={{ fontSize: 11 }} />
                        <Tooltip />
                        <Bar dataKey="impactos" fill="#10B981" radius={[0, 4, 4, 0]} name="Impactos" barSize={20} isAnimationActive={false} />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Detailed Table */}
            <div className="bg-white border border-gray-100 rounded-lg overflow-hidden shadow-sm">
                <h4 className="p-4 font-semibold border-b bg-gray-50 text-gray-700">Inventario de Sitios ({data.length})</h4>
                <div className="overflow-x-auto max-h-[500px]">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 sticky top-0 z-10">
                            <tr>
                                <th className="px-4 py-3">Código</th>
                                <th className="px-4 py-3">Municipio / Estado</th>
                                <th className="px-4 py-3">Tipo</th>
                                <th className="px-4 py-3">Anuncio</th>
                                <th className="px-4 py-3 text-right">Imp. Mensual</th>
                                <th className="px-4 py-3 text-right">Alcance</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((site) => (
                                <tr key={site.id} className="bg-white border-b hover:bg-gray-50">
                                    <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">
                                        {site.codigo_del_sitio}
                                    </td>
                                    <td className="px-4 py-3">
                                        {site.municipio}, {site.estado}
                                        <div className="text-xs text-gray-500">{site.zm}</div>
                                    </td>
                                    <td className="px-4 py-3">{site.tipo_de_mueble}</td>
                                    <td className="px-4 py-3">{site.tipo_de_anuncio}</td>
                                    <td className="px-4 py-3 text-right">
                                        {new Intl.NumberFormat('es-MX').format(site.impactos_mensuales || 0)}
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        {new Intl.NumberFormat('es-MX').format(site.alcance_mensual || 0)}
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
