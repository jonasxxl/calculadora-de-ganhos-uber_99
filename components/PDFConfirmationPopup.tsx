import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface PDFConfirmationPopupProps {
    isOpen: boolean;
    onClose: () => void;
    onShare: () => void;
    onView: () => void;
    isGenerating: boolean;
}

export const PDFConfirmationPopup = ({ isOpen, onClose, onShare, onView, isGenerating }: PDFConfirmationPopupProps) => {
    const navigate = useNavigate();

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-5 bg-black/80 backdrop-blur-sm transition-all duration-300">
            <div className="relative w-full max-w-[340px] bg-[#162e1e] rounded-[2.5rem] p-6 shadow-2xl border border-white/10 flex flex-col items-center text-center overflow-hidden ring-1 ring-white/10 animate-modal-enter">
                {/* Background Gradient */}
                <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-[#13ec5b]/10 to-transparent pointer-events-none"></div>

                {/* Status Icon */}
                {/* Status Icon */}
                <div className="relative mb-6 mt-4 flex items-center justify-center">
                    {/* Glow effect */}
                    <div className={`absolute inset-0 bg-[#13ec5b] blur-2xl rounded-full transition-all duration-500 ${isGenerating ? 'opacity-20 scale-100' : 'opacity-40 scale-125'}`}></div>

                    <div className="relative flex items-center justify-center size-20">
                        {isGenerating ? (
                            // Loading State - Circular Spinner
                            <div className="size-16 rounded-full border-4 border-[#13ec5b]/30 border-t-[#13ec5b] animate-spin"></div>
                        ) : (
                            // Success State - Animated Checkmark
                            <div className="size-20 bg-gradient-to-br from-[#13ec5b] to-[#0fb845] rounded-full flex items-center justify-center shadow-[0_0_25px_rgba(19,236,91,0.3)] ring-4 ring-[#162e1e] animate-scale-in">
                                <svg className="size-10 text-[#162e1e]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M5 13l4 4L19 7"
                                        className="animate-draw-check"
                                        style={{ strokeDasharray: 24, strokeDashoffset: 24 }}
                                    />
                                </svg>
                            </div>
                        )}
                    </div>
                </div>

                <style>{`
                    @keyframes draw-check {
                        to {
                            stroke-dashoffset: 0;
                        }
                    }
                    .animate-draw-check {
                        animation: draw-check 0.6s ease-out forwards 0.2s;
                    }
                    @keyframes scale-in {
                        from { transform: scale(0.8); opacity: 0; }
                        to { transform: scale(1); opacity: 1; }
                    }
                    .animate-scale-in {
                        animation: scale-in 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
                    }
                `}</style>

                {/* Content */}
                <div className="mb-8 relative z-10 w-full">
                    <h2 className="text-2xl font-extrabold text-white mb-2 tracking-tight">
                        {isGenerating ? 'Gerando Relatório...' : 'Relatório Gerado!'}
                    </h2>
                    <p className="text-gray-400 text-sm font-medium leading-relaxed px-4">
                        {isGenerating
                            ? 'Aguarde enquanto compilamos seus dados...'
                            : 'O resumo dos seus ganhos está pronto para envio.'}
                    </p>
                </div>

                {/* File Card (Only show when not generating) */}
                {!isGenerating && (
                    <div className="w-full bg-[#1e3d29]/60 border border-white/10 rounded-2xl p-3.5 flex items-center gap-3 mb-8 hover:bg-[#1e3d29] transition-colors group relative z-10">
                        <div className="size-12 rounded-xl bg-[#1e3d29] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform border border-white/5">
                            <span className="material-symbols-outlined text-[#13ec5b]">picture_as_pdf</span>
                        </div>
                        <div className="flex-1 text-left min-w-0">
                            <p className="text-white text-sm font-bold truncate">Relatório_Ganhos.pdf</p>
                            <div className="flex items-center gap-1.5 mt-0.5">
                                <span className="text-[#13ec5b] text-xs font-bold">Pronto</span>
                                <span className="size-1 rounded-full bg-gray-600"></span>
                                <span className="text-gray-400 text-xs">1.2 MB</span>
                            </div>
                        </div>
                        <div className="size-6 rounded-full bg-[#13ec5b]/20 flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined text-[#13ec5b] text-sm font-bold">check</span>
                        </div>
                    </div>
                )}

                {/* Actions (Disable or Hide during generation) */}
                <div className={`w-full flex flex-col gap-3 relative z-10 ${isGenerating ? 'opacity-50 pointer-events-none' : ''}`}>
                    <button
                        onClick={onShare}
                        className="w-full h-14 bg-[#13ec5b] hover:bg-[#0fb845] text-[#162e1e] rounded-full font-bold text-base flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(19,236,91,0.25)] active:scale-[0.98] transition-all transform"
                    >
                        <span className="material-symbols-outlined">share</span>
                        Compartilhar PDF
                    </button>
                    <button
                        onClick={onView}
                        className="w-full h-14 bg-[#1e3d29] hover:bg-[#1e3d29]/80 text-white border border-white/5 rounded-full font-bold text-base flex items-center justify-center gap-2 active:scale-[0.98] transition-all transform"
                    >
                        <span className="material-symbols-outlined text-gray-300">visibility</span>
                        Visualizar PDF
                    </button>
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="w-full py-2 text-sm text-gray-500 font-semibold hover:text-white transition-colors mt-2"
                    >
                        Voltar ao Início
                    </button>
                </div>
            </div>
        </div>
    );
};
