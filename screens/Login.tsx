import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { motion, AnimatePresence } from 'framer-motion';
import { authService } from '../services/authService';
import { useAppContext } from '../context/AppContext';

export const Login: React.FC = () => {
    const navigate = useNavigate();
    const { setUserName, setUserEmail, setUserPhoto } = useAppContext();
    const [showPassword, setShowPassword] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isRegisterMode, setIsRegisterMode] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Form states
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setIsLoading(true);

        try {
            // MOCK LOGIN FOR DEMO MODE
            console.log("Modo Demo Ativo: Simulando Login...");

            if (isRegisterMode && password !== confirmPassword) {
                throw new Error('As senhas não coincidem.');
            }

            // Simulate a delay
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Update AppContext with mock data
            setUserEmail(email || 'motorista@demo.com');
            setUserName(email ? email.split('@')[0] : 'Motorista');

            setIsSuccess(true);
            setTimeout(() => {
                navigate('/dashboard');
            }, 2500);
        } catch (err: any) {
            console.error(err);
            setError(err.message || 'Ocorreu um erro ao processar sua solicitação.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setError(null);
        setIsLoading(true);
        try {
            // MOCK GOOGLE LOGIN
            console.log("Modo Demo Ativo: Simulando Google Login...");
            await new Promise(resolve => setTimeout(resolve, 1500));

            setUserEmail('google.user@demo.com');
            setUserName('Usuário Google');
            setUserPhoto('https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=1000&auto=format&fit=crop');

            setIsSuccess(true);
            setTimeout(() => {
                navigate('/dashboard');
            }, 2500);
        } catch (err: any) {
            console.error(err);
            setError('Erro ao entrar com Google.');
        } finally {
            setIsLoading(false);
        }
    };

    if (isSuccess) {
        return (
            <div className="fixed inset-0 bg-[#c0fd3f] flex flex-col items-center justify-center z-[10000]">
                <div className="relative w-48 h-48 flex items-center justify-center">
                    <svg viewBox="0 0 100 100" className="w-full h-full">
                        <motion.path
                            d="M20 50 L45 75 L80 30"
                            fill="transparent"
                            stroke="black"
                            strokeWidth="10"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        />
                    </svg>
                </div>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    className="text-black text-4xl font-black mt-8 tracking-tighter"
                >
                    Perfeito
                </motion.h2>
            </div>
        );
    }

    return (
        <div className="bg-black min-h-screen font-sans antialiased text-white overflow-x-hidden">
            <div className="mx-auto max-w-md w-full relative min-h-screen flex flex-col bg-black">

                {/* Top Section with Kadu Logo */}
                <div className="relative h-[35vh] w-full overflow-hidden bg-black flex items-center justify-center">
                    <div className="absolute inset-0 z-10 flex items-center justify-center px-8">
                        <img
                            alt="Kadu Logo"
                            className="w-80 h-auto object-contain max-w-full"
                            src="/assets/kadu-logo.png"
                        />
                    </div>

                    {/* Back Button for Register Mode */}
                    {isRegisterMode && (
                        <button
                            onClick={() => {
                                setIsRegisterMode(false);
                                setError(null);
                            }}
                            className="absolute top-8 left-6 z-30 w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/10 active:scale-90 transition-transform"
                        >
                            <span className="material-symbols-outlined">arrow_back</span>
                        </button>
                    )}
                </div>

                {/* Form Section */}
                <div className="relative z-20 flex-1 -mt-12 bg-[#0A0A0A] rounded-t-[2.5rem] px-8 pt-10 pb-8 flex flex-col">
                    <div className="space-y-6">
                        <div className="text-center">
                            <h1 className="text-3xl font-extrabold text-white tracking-tight leading-tight mb-2">
                                {isRegisterMode ? 'Criar sua Conta' : 'Bem-vindo de volta'}
                            </h1>
                            <p className="text-gray-400 text-sm font-medium">
                                {isRegisterMode ? 'Preencha os dados para começar.' : 'Acesse seu painel e controle suas corridas.'}
                            </p>
                        </div>

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-red-500/10 border border-red-500/20 text-red-500 text-xs py-3 px-4 rounded-xl text-center font-bold"
                            >
                                {error}
                            </motion.div>
                        )}

                        {!isRegisterMode && (
                            <>
                                {/* Social Login Buttons */}
                                <div className="grid grid-cols-2 gap-4">
                                    <button
                                        onClick={handleGoogleLogin}
                                        disabled={isLoading}
                                        className="flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl py-3.5 transition-all active:scale-95 disabled:opacity-50"
                                    >
                                        <img alt="Google" className="w-5 h-5" src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" />
                                        <span className="text-xs font-black uppercase tracking-widest">Google</span>
                                    </button>
                                    <button
                                        onClick={handleGoogleLogin}
                                        disabled={isLoading}
                                        className="flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl py-3.5 transition-all active:scale-95 disabled:opacity-50"
                                    >
                                        <svg className="w-5 h-5 fill-[#1877F2]" viewBox="0 0 24 24">
                                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                        </svg>
                                        <span className="text-xs font-black uppercase tracking-widest">Facebook</span>
                                    </button>
                                </div>

                                <div className="relative flex items-center py-2">
                                    <div className="flex-grow border-t border-white/5"></div>
                                    <span className="flex-shrink mx-4 text-[10px] font-black text-gray-600 uppercase tracking-[0.2em]">Ou use seu email</span>
                                    <div className="flex-grow border-t border-white/5"></div>
                                </div>
                            </>
                        )}

                        <form onSubmit={handleLogin} className="space-y-5">
                            <div className="group">
                                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 ml-1">Email</label>
                                <div className="relative flex items-center">
                                    <span className="absolute left-5 text-gray-500 material-symbols-outlined text-xl">mail</span>
                                    <input
                                        className="w-full bg-[#1A1A1A] text-white pl-12 pr-5 py-4 rounded-2xl border-none focus:ring-2 focus:ring-[#c0fd3f] transition-all duration-300 placeholder-gray-600 font-medium text-sm"
                                        placeholder="motorista@exemplo.com"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        disabled={isLoading}
                                    />
                                </div>
                            </div>

                            <div className="group">
                                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 ml-1">Senha</label>
                                <div className="relative flex items-center">
                                    <span className="absolute left-5 text-gray-500 material-symbols-outlined text-xl">lock</span>
                                    <input
                                        className="w-full bg-[#1A1A1A] text-white pl-12 pr-12 py-4 rounded-2xl border-none focus:ring-2 focus:ring-[#c0fd3f] transition-all duration-300 placeholder-gray-600 font-medium text-sm"
                                        placeholder="••••••••"
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        disabled={isLoading}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-5 text-gray-500 hover:text-gray-300 transition-colors"
                                    >
                                        <span className="material-symbols-outlined text-xl">
                                            {showPassword ? "visibility" : "visibility_off"}
                                        </span>
                                    </button>
                                </div>
                            </div>

                            {isRegisterMode && (
                                <div className="group animate-in slide-in-from-top-2 duration-300">
                                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 ml-1">Repetir Senha</label>
                                    <div className="relative flex items-center">
                                        <span className="absolute left-5 text-gray-500 material-symbols-outlined text-xl">lock_reset</span>
                                        <input
                                            className="w-full bg-[#1A1A1A] text-white pl-12 pr-5 py-4 rounded-2xl border-none focus:ring-2 focus:ring-[#c0fd3f] transition-all duration-300 placeholder-gray-600 font-medium text-sm"
                                            placeholder="••••••••"
                                            type="password"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            required
                                            disabled={isLoading}
                                        />
                                    </div>
                                </div>
                            )}

                            {!isRegisterMode && (
                                <div className="flex justify-end">
                                    <button type="button" className="text-sm font-semibold text-gray-400 hover:text-[#c0fd3f] transition-colors">
                                        Esqueceu a senha?
                                    </button>
                                </div>
                            )}

                            <div className="pt-6">
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full bg-[#c0fd3f] hover:bg-[#a8e030] transition-all duration-300 rounded-2xl h-16 flex items-center justify-center active:scale-[0.97] border-b-4 border-[#90d020] disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isLoading ? (
                                        <div className="w-6 h-6 border-3 border-black/20 border-t-black rounded-full animate-spin"></div>
                                    ) : (
                                        <span className="text-black font-black text-xl uppercase tracking-[0.1em]">
                                            {isRegisterMode ? 'Salvar' : 'Entrar'}
                                        </span>
                                    )}
                                </button>
                            </div>
                        </form>

                        {!isRegisterMode && (
                            <div className="text-center pt-4">
                                <span className="text-sm text-gray-500">Não tem uma conta?</span>
                                <button
                                    onClick={() => {
                                        setIsRegisterMode(true);
                                        setError(null);
                                    }}
                                    className="text-sm font-bold text-[#c0fd3f] hover:underline ml-1"
                                >
                                    Criar conta
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
