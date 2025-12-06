import { useEffect, useState } from "react";
import { CampaignDetail } from "../types/campaign";
import GeneralTab from "./tabs/GeneralTab";
import PeriodsTab from "./tabs/PeriodsTab";
import SitesTab from "./tabs/SitesTab";
import "./CampaignDetail.css";

interface CampaignDetailProps {
    campaign: CampaignDetail | null;
    onClose?: () => void;
}

type TabType = 'general' | 'periods' | 'sites';

export default function ModalCampaignDetail({ campaign, onClose }: CampaignDetailProps) {
    const [open, setOpen] = useState<boolean>(!!campaign);
    const [activeTab, setActiveTab] = useState<TabType>('general');

    useEffect(() => {
        setOpen(!!campaign);
        if (campaign) setActiveTab('general'); // Reset tab on open
    }, [campaign]);

    const handleClose = () => {
        setOpen(false);
        if (onClose) onClose();
    };

    if (!campaign || !open) return null;

    return (
        <div className="modal__overlay">
            <div className="modal__content">

                {/* Header */}
                <div className="modal__header">
                    <div className="modal__campaign-info">
                        <div className="modal__badges">
                            <span className="modal__badge">
                                {campaign.tipo_campania}
                            </span>
                            <span className="modal__date">
                                {campaign.fecha_inicio.toString()} - {campaign.fecha_fin.toString()}
                            </span>
                        </div>
                        <h2 className="modal__title">{campaign.name}</h2>
                    </div>
                    <button
                        onClick={handleClose}
                        className="modal__close-btn"
                        aria-label="Cerrar modal"
                    >
                        <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Tabs Navigation */}
                <div className="modal__tabs">
                    <button
                        className={`modal__tab-btn ${activeTab === 'general' ? 'active' : ''}`}
                        onClick={() => setActiveTab('general')}
                    >
                        Resumen General
                    </button>
                    <button
                        className={`modal__tab-btn ${activeTab === 'periods' ? 'active' : ''}`}
                        onClick={() => setActiveTab('periods')}
                    >
                        Detalle de Períodos
                    </button>
                    <button
                        className={`modal__tab-btn ${activeTab === 'sites' ? 'active' : ''}`}
                        onClick={() => setActiveTab('sites')}
                    >
                        Detalle de Sitios
                    </button>
                </div>

                {/* Body Content */}
                <div className="modal__body">
                    {activeTab === 'general' && <GeneralTab campaign={campaign} />}
                    {activeTab === 'periods' && <PeriodsTab campaign={campaign} />}
                    {activeTab === 'sites' && <SitesTab campaign={campaign} />}
                </div>
            </div>
        </div>
    );
}

// Exportamos KPICard para que GeneralTab lo pueda usar
export function KPICard({ title, value, modifier }: { title: string, value: number | undefined, modifier: string }) {
    const formattedValue = value ? new Intl.NumberFormat('es-MX').format(value) : '0';
    return (
        <div className="kpi-card">
            <p className="kpi-card__title">{title}</p>
            <p className={`kpi-card__value kpi-card__value--${modifier}`}>{formattedValue}</p>
        </div>
    );
}