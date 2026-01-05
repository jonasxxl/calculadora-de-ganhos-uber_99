
import React, { useState, useRef } from 'react';
import { CameraIcon } from './icons';

interface ProfileManagerPopupProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: { name: string; email: string; phone: string; profileImage: string | null; coverImage: string | null }) => void;
    initialData: {
        name: string;
        email: string;
        phone: string;
        profileImage: string;
        coverImage?: string | null;
    };
}

export const ProfileManagerPopup: React.FC<ProfileManagerPopupProps> = ({ isOpen, onClose, onSave, initialData }) => {
    const [name, setName] = useState(initialData.name);
    const [email, setEmail] = useState(initialData.email);
    const [phone, setPhone] = useState(initialData.phone);
    const [profileImage, setProfileImage] = useState(initialData.profileImage);
    const [coverImage, setCoverImage] = useState<string | null>(initialData.coverImage || null);

    const profileInputRef = useRef<HTMLInputElement>(null);
    const coverInputRef = useRef<HTMLInputElement>(null);

    React.useEffect(() => {
        if (isOpen) {
            setName(initialData.name);
            setEmail(initialData.email);
            setPhone(initialData.phone);
            setProfileImage(initialData.profileImage);
            setCoverImage(initialData.coverImage || null);
        }
    }, [isOpen, initialData]);

    if (!isOpen) return null;

    const handleProfileImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const reader = new FileReader();
            reader.onload = (event) => {
                if (event.target?.result) {
                    setProfileImage(event.target.result as string);
                }
            };
            reader.readAsDataURL(e.target.files[0]);
        }
    };

    const handleCoverImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const reader = new FileReader();
            reader.onload = (event) => {
                if (event.target?.result) {
                    setCoverImage(event.target.result as string);
                }
            };
            reader.readAsDataURL(e.target.files[0]);
        }
    };

    const handleSave = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        onSave({ name, email, phone, profileImage, coverImage });
        onClose();
    };

    return (
        <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
            onClick={onClose}
        >
            <div
                className="w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden bg-transparent"
                onClick={e => e.stopPropagation()}
            >
                {/* Cover Image Section - Increased Height */}
                <div
                    className="relative h-48 bg-brand-accent/20 cursor-pointer group"
                    onClick={() => coverInputRef.current?.click()}
                >
                    {coverImage ? (
                        <img src={coverImage} alt="Cover" className="w-full h-full object-cover" />
                    ) : (
                        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, #FF7849 1px, transparent 1px)', backgroundSize: '10px 10px' }}></div>
                    )}

                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                        <CameraIcon className="w-8 h-8 text-white/80 group-hover:text-white" />
                    </div>
                    <input
                        type="file"
                        ref={coverInputRef}
                        className="hidden"
                        accept="image/*"
                        onChange={handleCoverImageChange}
                    />
                </div>

                {/* White Content Strip - Curved Top AND Bottom */}
                <div className="bg-brand-card rounded-[40px] -mt-12 px-6 pb-6 relative pt-16">

                    {/* Floating Profile Picture - Absolute Positioned on the Curve */}
                    <div className="absolute -top-14 left-1/2 transform -translate-x-1/2">
                        <div className="relative group cursor-pointer" onClick={() => profileInputRef.current?.click()}>
                            <img
                                src={profileImage}
                                alt="Profile"
                                className="w-28 h-28 rounded-full border-4 border-brand-card object-cover bg-brand-bg shadow-xl"
                            />
                            <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <CameraIcon className="w-6 h-6 text-white" />
                            </div>
                        </div>
                        <input
                            type="file"
                            ref={profileInputRef}
                            className="hidden"
                            accept="image/*"
                            onChange={handleProfileImageChange}
                        />
                    </div>

                    <h2 className="text-xl font-bold text-brand-primary-text text-center mb-6">Editar Perfil</h2>

                    <div className="space-y-4 mb-8">
                        <div>
                            <label className="text-xs font-bold text-brand-secondary-text uppercase tracking-wider mb-1 block">Nome de Exibição</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-brand-bg border border-brand-border rounded-lg px-4 py-3 text-brand-primary-text focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none transition-all placeholder-brand-secondary-text/50"
                            />
                        </div>
                        <div>
                            <label className="text-xs font-bold text-brand-secondary-text uppercase tracking-wider mb-1 block">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-brand-bg border border-brand-border rounded-lg px-4 py-3 text-brand-primary-text focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none transition-all placeholder-brand-secondary-text/50"
                            />
                        </div>
                        <div>
                            <label className="text-xs font-bold text-brand-secondary-text uppercase tracking-wider mb-1 block">Telefone</label>
                            <input
                                type="tel"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="w-full bg-brand-bg border border-brand-border rounded-lg px-4 py-3 text-brand-primary-text focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none transition-all placeholder-brand-secondary-text/50"
                                placeholder="(00) 00000-0000"
                            />
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <button
                            onClick={onClose}
                            className="flex-1 py-3 rounded-xl border border-brand-border text-brand-secondary-text font-bold hover:bg-brand-bg transition-colors"
                        >
                            Cancelar
                        </button>
                        <button
                            onClick={handleSave}
                            className="flex-1 py-3 rounded-xl bg-brand-accent text-white font-bold shadow-glow hover:bg-brand-accent-hover transition-colors"
                        >
                            Salvar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
