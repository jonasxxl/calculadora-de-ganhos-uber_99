import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { generateReportFromData, generateSampleReport } from '../utils/pdfGenerator';

export const PDFViewer = () => {
    const navigate = useNavigate();
    const { userName, carModel, tripHistory, refuelHistory } = useAppContext();

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleDownload = () => {
        if (tripHistory && tripHistory.length > 0) {
            const now = new Date();
            const monthName = now.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
            generateReportFromData(userName, carModel, tripHistory, refuelHistory || [], monthName);
        } else {
            generateSampleReport(userName, carModel);
        }
    };

    return (
        <div className="bg-[#f6f8f6] dark:bg-[#102216] font-display antialiased overflow-hidden h-screen flex flex-col relative">

            {/* Styles specific to this component */}
            <style>{`
                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .no-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
                .glass-panel {
                    background: rgba(16, 34, 22, 0.85);
                    backdrop-filter: blur(12px);
                    -webkit-backdrop-filter: blur(12px);
                    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
                }
                .pdf-shadow {
                    box-shadow: 0 10px 40px -10px rgba(0,0,0,0.5);
                }
            `}</style>

            {/* Top App Bar / Header */}
            <header className="fixed top-0 left-0 right-0 z-50 glass-panel text-white transition-all duration-300">
                {/* Status Bar Area Placeholder for iOS */}
                <div className="h-4 w-full"></div> {/* Adjusted height for web/simulated mobile */}
                <div className="flex items-center justify-between px-4 pb-3 pt-2">
                    {/* Back Button */}
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center justify-center size-10 rounded-full hover:bg-white/10 active:bg-white/20 transition-colors"
                    >
                        <span className="material-symbols-outlined text-[28px]">arrow_back</span>
                    </button>
                    {/* Title */}
                    <div className="flex-1 text-center mx-2">
                        <h1 className="text-base sm:text-lg font-bold leading-tight truncate">
                            Relatório de Ganhos - Out 2023
                        </h1>
                        <p className="text-xs text-white/60 font-medium">PDF • 1.2 MB</p>
                    </div>
                    {/* Share Button */}
                    <button className="flex items-center justify-center size-10 rounded-full hover:bg-white/10 active:bg-white/20 transition-colors text-[#13ec5b]">
                        <span className="material-symbols-outlined text-[24px]">ios_share</span>
                    </button>
                </div>
            </header>

            {/* Main Content Area: PDF Viewer */}
            <main className="flex-1 overflow-y-auto no-scrollbar pt-[100px] pb-[140px] bg-[#f6f8f6] dark:bg-[#0b160e] relative w-full h-full">
                <div className="flex flex-col items-center gap-6 px-4 min-h-full justify-start w-full max-w-2xl mx-auto">

                    {/* Page 1 */}
                    <div className="w-full relative group">
                        {/* PDF Page Container */}
                        <div className="bg-white rounded-lg aspect-[1/1.414] w-full pdf-shadow overflow-hidden relative">
                            {/* Placeholder content simulating a Earnings Report PDF page */}
                            <div className="p-8 h-full flex flex-col text-neutral-800">
                                {/* Header of PDF */}
                                <div className="flex justify-between items-end border-b-2 border-green-500 pb-4 mb-6">
                                    <div>
                                        <h2 className="text-2xl font-bold text-neutral-900">Relatório de Ganhos</h2>
                                        <p className="text-sm text-neutral-500">Outubro 01 - Outubro 31, 2023</p>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-xs uppercase tracking-wider text-neutral-400 font-bold">Total Líquido</div>
                                        <div className="text-3xl font-bold text-green-600">R$ 4.250,80</div>
                                    </div>
                                </div>
                                {/* Content Mockup */}
                                <div className="space-y-4">
                                    {/* Chart Area */}
                                    <div className="h-48 bg-neutral-100 rounded-md w-full relative overflow-hidden" style={{ backgroundImage: 'linear-gradient(to bottom, transparent 95%, #e5e5e5 95%), linear-gradient(to right, transparent 95%, #e5e5e5 95%)', backgroundSize: '20px 20px' }}>
                                        {/* Fake bars */}
                                        <div className="absolute bottom-0 left-4 w-6 h-[40%] bg-green-400/80 rounded-t-sm"></div>
                                        <div className="absolute bottom-0 left-14 w-6 h-[60%] bg-green-500/80 rounded-t-sm"></div>
                                        <div className="absolute bottom-0 left-24 w-6 h-[50%] bg-green-400/80 rounded-t-sm"></div>
                                        <div className="absolute bottom-0 left-34 w-6 h-[85%] bg-green-600/80 rounded-t-sm"></div>
                                        <div className="absolute bottom-0 left-44 w-6 h-[45%] bg-green-400/80 rounded-t-sm"></div>
                                    </div>
                                    {/* Table Rows */}
                                    <div className="flex flex-col gap-2 pt-4">
                                        <div className="flex justify-between text-xs font-bold text-neutral-400 border-b pb-1">
                                            <span>DATA</span>
                                            <span>CORRIDAS</span>
                                            <span>VALOR</span>
                                        </div>
                                        <div className="flex justify-between text-sm py-1 border-b border-neutral-100">
                                            <span>01 Out</span>
                                            <span>12</span>
                                            <span>R$ 245,00</span>
                                        </div>
                                        <div className="flex justify-between text-sm py-1 border-b border-neutral-100">
                                            <span>02 Out</span>
                                            <span>15</span>
                                            <span>R$ 310,50</span>
                                        </div>
                                        <div className="flex justify-between text-sm py-1 border-b border-neutral-100">
                                            <span>03 Out</span>
                                            <span>08</span>
                                            <span>R$ 180,20</span>
                                        </div>
                                        <div className="flex justify-between text-sm py-1 border-b border-neutral-100">
                                            <span>04 Out</span>
                                            <span>22</span>
                                            <span>R$ 450,00</span>
                                        </div>
                                    </div>
                                </div>
                                {/* Footer Mockup */}
                                <div className="mt-auto pt-6 border-t border-neutral-200 flex justify-between items-center text-[10px] text-neutral-400">
                                    <span>Gerado automaticamente</span>
                                    <span>Página 1 de 2</span>
                                </div>
                            </div>
                        </div>
                        {/* Page Number Badge Overlay (Native feel) */}
                        <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm text-white text-[10px] px-2 py-1 rounded-md font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                            1
                        </div>
                    </div>

                    {/* Page 2 */}
                    <div className="w-full relative group pb-8">
                        <div className="bg-white rounded-lg aspect-[1/1.414] w-full pdf-shadow overflow-hidden relative">
                            {/* Placeholder content for Page 2 */}
                            <div className="p-8 h-full flex flex-col text-neutral-800 opacity-90">
                                <div className="flex justify-between items-center border-b border-neutral-200 pb-4 mb-6">
                                    <h2 className="text-lg font-bold text-neutral-700">Detalhamento de Gastos</h2>
                                </div>
                                <div className="space-y-6">
                                    <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-100">
                                        <h3 className="text-sm font-bold text-neutral-600 mb-3">Combustível</h3>
                                        <div className="h-2 bg-neutral-200 rounded-full w-full overflow-hidden">
                                            <div className="h-full bg-red-400 w-[65%]"></div>
                                        </div>
                                        <div className="flex justify-between mt-2 text-xs">
                                            <span className="text-neutral-500">Gasto: R$ 850,00</span>
                                            <span className="font-bold text-red-500">65% do custo</span>
                                        </div>
                                    </div>
                                    <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-100">
                                        <h3 className="text-sm font-bold text-neutral-600 mb-3">Manutenção</h3>
                                        <div className="h-2 bg-neutral-200 rounded-full w-full overflow-hidden">
                                            <div className="h-full bg-orange-400 w-[20%]"></div>
                                        </div>
                                        <div className="flex justify-between mt-2 text-xs">
                                            <span className="text-neutral-500">Gasto: R$ 260,00</span>
                                            <span className="font-bold text-orange-500">20% do custo</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-auto pt-6 border-t border-neutral-200 flex justify-between items-center text-[10px] text-neutral-400">
                                    <span>Gerado automaticamente</span>
                                    <span>Página 2 de 2</span>
                                </div>
                            </div>
                        </div>
                        <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm text-white text-[10px] px-2 py-1 rounded-md font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                            2
                        </div>
                    </div>

                </div>
            </main>

            {/* Floating Action Buttons & Controls (Bottom Overlay) */}
            <div className="fixed bottom-0 left-0 right-0 z-50 pointer-events-none">
                {/* Gradient fade for smooth content scroll behind controls */}
                <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-[#102216] to-transparent pointer-events-none"></div>
                <div className="relative w-full pb-8 pt-4 px-6 flex flex-col items-center gap-4 pointer-events-auto">

                    {/* Floating Navigation Pill */}
                    <div className="flex items-center gap-1 bg-[#1a2c20]/90 backdrop-blur-md border border-white/5 shadow-xl rounded-full px-2 py-1.5 min-w-[200px] justify-between">
                        {/* Prev Button */}
                        <button className="size-8 flex items-center justify-center rounded-full text-white/50 hover:text-white hover:bg-white/10 active:bg-white/20 transition-all disabled:opacity-30">
                            <span className="material-symbols-outlined text-[20px]">chevron_left</span>
                        </button>
                        {/* Page Indicator */}
                        <div className="flex flex-col items-center px-2 cursor-pointer select-none">
                            <span className="text-sm font-bold text-white tracking-wide">1 <span className="text-white/40 text-xs font-normal">/ 2</span></span>
                        </div>
                        {/* Next Button */}
                        <button className="size-8 flex items-center justify-center rounded-full text-[#13ec5b] hover:bg-[#13ec5b]/20 active:bg-[#13ec5b]/30 transition-all">
                            <span className="material-symbols-outlined text-[20px]">chevron_right</span>
                        </button>
                    </div>

                    {/* Optional: Zoom / View Actions Row */}
                    <div className="flex items-center gap-4 w-full justify-center">
                        <button className="flex items-center justify-center size-10 rounded-full bg-[#1a2c20] border border-white/5 shadow-lg text-white hover:text-[#13ec5b] transition-colors">
                            <span className="material-symbols-outlined text-[20px]">zoom_out</span>
                        </button>

                        {/* Primary Action FAB */}
                        <button
                            onClick={handleDownload}
                            className="flex items-center gap-2 bg-[#13ec5b] text-[#102216] font-bold text-sm py-2.5 px-6 rounded-full shadow-lg shadow-[#13ec5b]/20 hover:brightness-110 transition-all active:scale-95"
                        >
                            <span className="material-symbols-outlined text-[20px]">download</span>
                            <span>Baixar PDF</span>
                        </button>

                        <button className="flex items-center justify-center size-10 rounded-full bg-[#1a2c20] border border-white/5 shadow-lg text-white hover:text-[#13ec5b] transition-colors">
                            <span className="material-symbols-outlined text-[20px]">zoom_in</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
