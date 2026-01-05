import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Mic, Settings, AlertTriangle, Bot, User, Send } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface Message {
    id: string;
    content: string;
    role: 'user' | 'assistant' | 'alert';
    timestamp: Date;
    alertData?: {
        title: string;
        value: string;
        icon: 'traffic-light' | 'warning';
    };
}

export const AIScreen = () => {
    const navigate = useNavigate();
    const { userPhoto } = useAppContext();

    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            content: 'E aí, parceiro! 🚗 Acabei de analisar uma corrida de 5km por R$12. O valor tá ok, mas o trânsito nessa região tá um caos. Vai encarar? 😉',
            role: 'assistant',
            timestamp: new Date()
        },
        {
            id: '2',
            content: 'Se fosse em 5 min eu faria rindo. Mas nesse trânsito é prejuízo na certa. 🔥',
            role: 'assistant',
            timestamp: new Date()
        },
        {
            id: '3',
            content: '',
            role: 'alert',
            timestamp: new Date(),
            alertData: {
                title: "ALERTA DE RISCO",
                value: "Lucro Baixo • Trânsito Intenso",
                icon: 'traffic-light'
            }
        }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const mockResponses = [
        "Hmm, acho arriscado. Melhor esperar a próxima. 👆",
        "Sugestão: Liga o modo turbo e vai! Essa paga bem. 🚀",
        "Olha, por esse valor, nem ligo o carro. 😴",
        "Cuidado com essa área, hein? Histórico complicado. 👀",
        "Manda ver! O dia tá rendendo e essa encaixa bem. 💰"
    ];

    const handleSend = () => {
        if (!input.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            content: input,
            role: 'user',
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsTyping(true);

        // Simulate AI response
        setTimeout(() => {
            const response: Message = {
                id: (Date.now() + 1).toString(),
                content: mockResponses[Math.floor(Math.random() * mockResponses.length)],
                role: 'assistant',
                timestamp: new Date()
            };
            setMessages(prev => [...prev, response]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-[#0f0c29] bg-gradient-to-b from-[#0f0c29] via-[#302b63] to-[#24243e] flex flex-col font-sans relative overflow-hidden">

            {/* Ambient Background Effects */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-600/20 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-[20%] right-[-10%] w-80 h-80 bg-blue-600/20 rounded-full blur-[100px]"></div>

                {/* Floating Icons */}
                <div className="absolute top-[15%] right-[10%] text-2xl animate-float-slow opacity-20">🚀</div>
                <div className="absolute top-[45%] left-[5%] text-2xl animate-float-delayed opacity-20">💸</div>
                <div className="absolute bottom-[35%] right-[15%] text-2xl animate-pulse-slow opacity-20">⚡</div>
            </div>

            {/* Header */}
            <div className="px-5 pt-6 pb-4 safe-area-top z-20 bg-white/5 backdrop-blur-md border-b border-white/5">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => navigate(-1)}
                            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all border border-white/5 mr-2"
                        >
                            <ArrowLeft className="w-5 h-5 text-white/80" />
                        </button>
                        {/* Avatar Moderno */}
                        <div className="relative group">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FF0080] to-[#7928CA] p-[2px] shadow-lg shadow-purple-500/30">
                                <div className="w-full h-full bg-[#1a103d] rounded-[14px] flex items-center justify-center overflow-hidden">
                                    <Bot className="w-7 h-7 text-white" />
                                </div>
                            </div>
                            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#00FF94] border-2 border-[#1a103d] rounded-full animate-pulse"></div>
                        </div>

                        <div className="flex flex-col">
                            <h1 className="text-lg font-bold text-white tracking-wide">CO-PILOTO </h1>
                            <div className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#00FF94]"></span>
                                <span className="text-white/60 text-xs font-medium">Online</span>
                            </div>
                        </div>
                    </div>

                    <button
                        className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all border border-white/5"
                    >
                        <Settings className="w-5 h-5 text-white/80" />
                    </button>
                </div>
            </div>

            {/* Chat Container */}
            <div className="flex-1 overflow-hidden flex flex-col relative z-10">

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6 pb-32 no-scrollbar">
                    {messages.map((message, index) => (
                        <div
                            key={message.id}
                            className={`flex flex-col w-full animate-fade-slide-up ${message.role === 'user' ? 'items-end' : 'items-start'}`}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            {/* AI Message */}
                            {message.role === 'assistant' && (
                                <div className="flex gap-3 max-w-[85%] group">
                                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#FF0080] to-[#7928CA] flex items-center justify-center flex-shrink-0 mt-1 shadow-md">
                                        <Bot className="w-4 h-4 text-white" />
                                    </div>
                                    <div className="bg-[#2D2B42]/90 backdrop-blur-sm border border-white/10 p-4 rounded-2xl rounded-tl-none text-white shadow-xl">
                                        <p className="text-sm leading-relaxed font-medium text-gray-100">{message.content}</p>
                                    </div>
                                </div>
                            )}

                            {/* Alert Message */}
                            {message.role === 'alert' && message.alertData && (
                                <div className="max-w-[85%] mt-2 ml-11">
                                    <div className="bg-gradient-to-r from-orange-600/90 to-red-600/90 backdrop-blur-md p-4 rounded-2xl text-white shadow-lg border border-orange-500/30 flex items-center gap-4 animate-pulse-slow">
                                        <div className="bg-white/20 p-2.5 rounded-full backdrop-blur-sm">
                                            <AlertTriangle className="w-5 h-5 text-white" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-xs uppercase tracking-wider text-orange-100 mb-0.5">{message.alertData.title}</h3>
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm font-bold text-white">{message.alertData.value}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* User Message */}
                            {message.role === 'user' && (
                                <div className="flex gap-3 max-w-[85%] flex-row-reverse">
                                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0 mt-1 shadow-md overflow-hidden">
                                        {userPhoto ? (
                                            <img src={userPhoto} alt="User" className="w-full h-full object-cover" />
                                        ) : (
                                            <User className="w-4 h-4 text-white" />
                                        )}
                                    </div>
                                    <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-4 rounded-2xl rounded-tr-none shadow-lg shadow-blue-900/20">
                                        <p className="text-sm font-medium leading-relaxed">{message.content}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}

                    {/* Typing Indicator */}
                    {isTyping && (
                        <div className="flex gap-3 items-center animate-fade-in ml-1">
                            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#FF0080] to-[#7928CA] flex items-center justify-center flex-shrink-0 shadow-md">
                                <Bot className="w-4 h-4 text-white" />
                            </div>
                            <div className="bg-[#2D2B42]/80 p-3 rounded-2xl rounded-tl-none flex gap-1.5 border border-white/5">
                                <div className="w-1.5 h-1.5 rounded-full bg-white/60 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                <div className="w-1.5 h-1.5 rounded-full bg-white/60 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                <div className="w-1.5 h-1.5 rounded-full bg-white/60 animate-bounce" style={{ animationDelay: '300ms' }}></div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area - Floating above NavBar */}
                <div className="absolute bottom-24 left-0 right-0 px-4 z-30">
                    <div className="bg-[#1a103d]/80 backdrop-blur-xl border border-white/10 rounded-[24px] p-2 flex items-center shadow-2xl shadow-black/50">
                        <button className="p-3 text-white/50 hover:text-white transition-colors rounded-full hover:bg-white/5">
                            <Mic className="w-5 h-5" />
                        </button>
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Pergunte ao Zé do Pneu..."
                            className="flex-1 bg-transparent border-none focus:ring-0 text-sm px-3 text-white placeholder-white/30 font-medium"
                        />
                        <button
                            onClick={handleSend}
                            disabled={!input.trim()}
                            className="w-10 h-10 bg-gradient-to-r from-[#FF0080] to-[#7928CA] rounded-full flex items-center justify-center text-white shadow-lg hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                        >
                            <ArrowLeft className="w-5 h-5 rotate-180" />
                        </button>
                    </div>
                </div>
            </div>
        </div >
    );
};
