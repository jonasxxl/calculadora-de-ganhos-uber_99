import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const NewExpense = () => {
    const navigate = useNavigate();
    const [amount, setAmount] = useState('R$ 0,00');
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

    const [recentExpenses, setRecentExpenses] = useState([
        { id: 1, icon: 'local_gas_station', title: 'Posto Shell', date: 'Ontem, 18:30', amount: 'R$ 150,00', color: 'text-[#13ec5b] bg-[#13ec5b]/10' },
        { id: 2, icon: 'local_parking', title: 'Shopping Morumbi', date: '23 Out, 14:00', amount: 'R$ 22,00', color: 'text-blue-500 bg-blue-500/10' },
    ]);

    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [popupValue, setPopupValue] = useState('');
    const [selectedCategoryData, setSelectedCategoryData] = useState<any>(null);

    const categories = [
        { id: 'fuel', icon: 'local_gas_station', label: 'Combustível' },
        { id: 'parking', icon: 'local_parking', label: 'Estacionamento' },
        { id: 'ipva', icon: 'receipt_long', label: 'IPVA' },
        { id: 'licensing', icon: 'badge', label: 'Licenciamento' },
        { id: 'fine', icon: 'warning', label: 'Multa' },
        { id: 'toll', icon: 'toll', label: 'Pedágio' },
        { id: 'phone', icon: 'phonelink_ring', label: 'Celular' },
        { id: 'insurance', icon: 'health_and_safety', label: 'Seguro' },
        { id: 'rent', icon: 'key', label: 'Aluguel' },
    ];

    const handleCategoryClick = (category: any) => {
        setSelectedCategory(category.id);
        setSelectedCategoryData(category);
        setPopupValue('');
        setIsPopupOpen(true);
    };

    const handleConfirmPopup = () => {
        if (!selectedCategoryData) return;

        setAmount(`R$ ${popupValue || '0,00'}`);

        const newExpense = {
            id: Date.now(),
            icon: selectedCategoryData.icon,
            title: selectedCategoryData.label,
            date: 'Hoje, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            amount: `R$ ${popupValue || '0,00'}`,
            color: 'text-[#13ec5b] bg-[#13ec5b]/10' // Updated brand color
        };

        setRecentExpenses(prev => [newExpense, ...prev]);
        setIsPopupOpen(false);
    };

    return (
        <div className="bg-[#09090b] font-display antialiased min-h-screen flex flex-col relative overflow-hidden text-white transition-colors duration-300 selection:bg-[#ccfd34] selection:text-black">
            {/* Styles for animations and scrollbar */}
            <style>{`
                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .no-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                    animation: fadeIn 0.4s ease-out forwards;
                }
                @keyframes popupIn {
                    from { opacity: 0; transform: scale(0.95) translateY(10px); }
                    to { opacity: 1; transform: scale(1) translateY(0); }
                }
                .animate-popup {
                    animation: popupIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
            `}</style>

            {/* Header */}
            <header className="sticky top-0 z-50 bg-[#09090b]/95 backdrop-blur-sm px-4 py-3 flex items-center justify-between border-b border-white/5">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center justify-center w-10 h-10 rounded-full active:bg-white/10 transition-colors text-white"
                >
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <h1 className="text-lg font-bold tracking-tight">Nova Despesa</h1>
                <button className="flex items-center justify-center w-10 h-10 rounded-full text-white opacity-0 pointer-events-none">
                    <span className="material-symbols-outlined">more_vert</span>
                </button>
            </header>

            {/* Main Content */}
            <main className={`flex-1 w-full max-w-md mx-auto flex flex-col px-4 pb-44 pt-4 overflow-y-auto no-scrollbar transition-all duration-300 ${isPopupOpen ? 'blur-[2px]' : ''}`}>

                {/* Amount Input */}
                <div className="flex flex-col items-center justify-center py-6 animate-fade-in">
                    <p className="text-sm font-medium text-gray-500 mb-2">Valor Total</p>
                    <div className="relative group w-full">
                        <input
                            className="bg-transparent text-center text-4xl font-extrabold text-white border-none focus:ring-0 p-0 w-full placeholder-gray-500 caret-[#ccfd34]"
                            placeholder="R$ 0,00"
                            type="text"
                            value={amount}
                            readOnly
                        />
                        {/* Removed underline here since it's read-only/display */}
                    </div>
                </div>

                {/* Categories */}
                <section className="mt-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-base font-bold text-white">Categoria</h3>
                        <span className="text-xs font-medium text-[#ccfd34]">Escolher</span>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => handleCategoryClick(cat)}
                                className={`group flex items-center gap-2 px-6 py-3 rounded-full transition-all transform active:scale-95 ${selectedCategory === cat.id
                                    ? 'bg-[#13ec5b] text-[#050A07] font-bold shadow-[0_0_20px_rgba(19,236,91,0.3)]'
                                    : 'bg-[#161b18] border border-white/5 text-white/50 font-bold hover:bg-[#1c2e20] hover:text-white/80'
                                    }`}
                            >
                                <span className={`material-symbols-outlined text-[20px] ${selectedCategory === cat.id ? 'text-black' : 'text-current'}`}>{cat.icon}</span>
                                <span className="text-xs uppercase tracking-wider">{cat.label}</span>
                            </button>
                        ))}
                    </div>
                </section>

                {/* Recent Expenses */}
                <section className="mt-8 animate-fade-in" style={{ animationDelay: '0.15s' }}>
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-base font-bold text-white">Despesas Recentes</h3>
                        <button className="text-xs font-medium text-[#ccfd34] hover:text-[#b0e022] transition-colors">Ver todas</button>
                    </div>
                    <div className="space-y-3">
                        {recentExpenses.map((expense) => (
                            <div key={expense.id} className="flex items-center justify-between p-3.5 rounded-2xl bg-[#18181b] border border-white/5 active:scale-[0.99] transition-transform cursor-pointer">
                                <div className="flex items-center gap-3">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${expense.color}`}>
                                        <span className="material-symbols-outlined">{expense.icon}</span>
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-white">{expense.title}</p>
                                        <p className="text-xs text-gray-400">{expense.date}</p>
                                    </div>
                                </div>
                                <p className="text-sm font-bold text-white">{expense.amount}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* History Button */}
                <section className="mt-6 animate-fade-in" style={{ animationDelay: '0.18s' }}>
                    <button className="w-full relative overflow-hidden group py-4 rounded-2xl bg-[#ccfd34]/10 border border-[#ccfd34]/20 transition-all active:scale-[0.98]">
                        <div className="absolute inset-0 bg-[#ccfd34]/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="flex items-center justify-center gap-2 relative z-10">
                            <span className="material-symbols-outlined text-[#ccfd34]">calendar_month</span>
                            <span className="font-bold text-[#ccfd34] text-base tracking-wide">VER DATAS E HISTÓRICO</span>
                        </div>
                    </button>
                </section>

                {/* Details */}
                <section className="mt-8 space-y-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                    <h3 className="text-base font-bold text-white">Detalhes</h3>
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <span className="material-symbols-outlined text-gray-400 group-focus-within:text-[#ccfd34] transition-colors">calendar_today</span>
                        </div>
                        <input
                            className="block w-full pl-12 pr-4 py-4 rounded-2xl bg-[#18181b] border border-white/5 text-white placeholder-gray-500 focus:border-[#ccfd34] focus:ring-1 focus:ring-[#ccfd34] transition-all text-sm font-medium shadow-sm outline-none"
                            type="date"
                            defaultValue="2023-10-27"
                        />
                    </div>
                    <div className="relative group">
                        <div className="absolute top-4 left-0 pl-4 flex items-start pointer-events-none">
                            <span className="material-symbols-outlined text-gray-400 group-focus-within:text-[#ccfd34] transition-colors">edit_note</span>
                        </div>
                        <textarea
                            className="block w-full pl-12 pr-4 py-4 rounded-2xl bg-[#18181b] border border-white/5 text-white placeholder-gray-500 focus:border-[#ccfd34] focus:ring-1 focus:ring-[#ccfd34] transition-all text-sm font-medium shadow-sm resize-none outline-none"
                            placeholder="Adicionar observações..."
                            rows={3}
                        ></textarea>
                    </div>
                </section>
            </main>

            {/* Sticky Save Button (Blurred when popup is open) */}
            <div className={`fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#09090b] via-[#09090b] to-transparent pt-8 z-40 transition-all duration-300 ${isPopupOpen ? 'blur-[2px]' : ''}`}>
                <div className="max-w-md mx-auto">
                    <button className="w-full flex items-center justify-center gap-2 bg-[#ccfd34] hover:bg-[#b0e022] text-black font-bold text-lg py-4 rounded-full shadow-[0_4px_20px_rgba(204,253,52,0.25)] active:scale-[0.98] transition-all hover:shadow-[0_4px_25px_rgba(204,253,52,0.35)]">
                        <span className="material-symbols-outlined">check_circle</span>
                        Salvar Despesa
                    </button>
                </div>
            </div>

            {/* Popup Modal */}
            {isPopupOpen && selectedCategoryData && (
                <div aria-modal="true" className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={() => setIsPopupOpen(false)}></div>
                    <div className="relative w-full max-w-[320px] bg-[#1c2e20] rounded-[2rem] p-6 shadow-2xl shadow-black/60 border border-white/10 animate-popup">
                        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-48 h-48 bg-[#13ec5b]/20 blur-[60px] rounded-full pointer-events-none"></div>
                        <div className="relative z-10 flex flex-col items-center">
                            <div className="w-16 h-16 rounded-full bg-[#18181b] border border-[#13ec5b]/30 flex items-center justify-center mb-4 shadow-[0_0_15px_rgba(19,236,91,0.15)]">
                                <span className="material-symbols-outlined text-[#13ec5b] text-3xl">{selectedCategoryData.icon}</span>
                            </div>
                            <h3 className="text-white font-bold text-xl mb-1">{selectedCategoryData.label}</h3>
                            <p className="text-gray-400 text-xs font-semibold uppercase tracking-widest mb-6">Inserir Valor</p>

                            <div className="relative w-full mb-8 group">
                                <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                                    <span className="text-gray-500 text-2xl font-bold group-focus-within:text-[#ccfd34] transition-colors duration-300">R$</span>
                                </div>
                                <input
                                    autoFocus
                                    className="w-full bg-black/30 border border-white/10 rounded-2xl py-5 pl-12 pr-4 text-4xl font-extrabold text-white text-center focus:border-[#ccfd34]/50 focus:ring-1 focus:ring-[#ccfd34]/50 outline-none transition-all placeholder-gray-600 shadow-inner"
                                    inputMode="decimal"
                                    type="text"
                                    placeholder="0,00"
                                    value={popupValue}
                                    onChange={(e) => setPopupValue(e.target.value)}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3 w-full">
                                <button
                                    onClick={() => setIsPopupOpen(false)}
                                    className="py-3.5 rounded-xl border border-white/10 bg-white/5 text-gray-300 font-bold text-sm hover:bg-white/10 hover:text-white active:scale-95 transition-all"
                                >
                                    Cancelar
                                </button>
                                <button
                                    onClick={handleConfirmPopup}
                                    className="py-3.5 rounded-xl bg-[#ccfd34] hover:bg-[#b0e022] text-black font-bold text-sm shadow-[0_0_20px_rgba(204,253,52,0.25)] hover:shadow-[0_0_25px_rgba(204,253,52,0.35)] active:scale-95 transition-all"
                                >
                                    Confirmar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
