import React, { Suspense, lazy } from 'react';
import { HashRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';

// Lightweight Components
import { FloatingMenu } from './components/FloatingMenu';
import { PermissionsManager } from './components/PermissionsManager';
import { OperationMode } from './screens/OperationMode';
import { KaduLogo } from './components/icons';

// Heavy Screens (Lazy Loaded)
const SplashScreen = lazy(() => import('./screens/SplashScreen').then(m => ({ default: m.SplashScreen })));
const Welcome = lazy(() => import('./screens/Welcome').then(m => ({ default: m.Welcome })));
const Login = lazy(() => import('./screens/Login').then(m => ({ default: m.Login })));
const Dashboard = lazy(() => import('./screens/Dashboard').then(m => ({ default: m.Dashboard })));
const Plans = lazy(() => import('./screens/Plans').then(m => ({ default: m.Plans })));
const History = lazy(() => import('./screens/History').then(m => ({ default: m.History })));
const NearbyStations = lazy(() => import('./screens/NearbyStations').then(m => ({ default: m.NearbyStations })));
const Settings = lazy(() => import('./screens/Settings').then(m => ({ default: m.Settings })));
const EditProfile = lazy(() => import('./screens/EditProfile').then(m => ({ default: m.EditProfile })));
const EarningsCalculator = lazy(() => import('./screens/EarningsCalculator').then(m => ({ default: m.EarningsCalculator })));
const PopupSettings = lazy(() => import('./screens/PopupSettings').then(m => ({ default: m.PopupSettings })));
const VersusComparison = lazy(() => import('./screens/VersusComparison').then(m => ({ default: m.VersusComparison })));
const AnalysisPreview = lazy(() => import('./screens/AnalysisPreview').then(m => ({ default: m.AnalysisPreview })));
const PDFViewer = lazy(() => import('./screens/PDFViewer').then(m => ({ default: m.PDFViewer })));
const NewExpense = lazy(() => import('./screens/NewExpense').then(m => ({ default: m.NewExpense })));

// Tools (Lazy Loaded)
const TrafficLightSettings = lazy(() => import('./components/TrafficLightSettings').then(m => ({ default: m.TrafficLightSettings })));
const VsPlatform = lazy(() => import('./components/VsPlatform').then(m => ({ default: m.VsPlatform })));
const SpyCameraSettings = lazy(() => import('./components/SpyCameraSettings').then(m => ({ default: m.SpyCameraSettings })));
const CherryPickerSettings = lazy(() => import('./components/CherryPickerSettings').then(m => ({ default: m.CherryPickerSettings })));
const PermissionsSettings = lazy(() => import('./components/PermissionsSettings').then(m => ({ default: m.PermissionsSettings })));
const ProfitZones = lazy(() => import('./components/ProfitZones').then(m => ({ default: m.ProfitZones })));

// Loading Component (Simplified to avoid the circle as requested)
const LoadingScreen = () => (
    <div className="min-h-screen bg-[#09090b]"></div>
);

// Wrapper for tools
const ToolWrapper = ({ component: Component }: { component: React.ComponentType<any> }) => {
    const navigate = useNavigate();
    const {
        trafficLightConfig, setTrafficLightConfig,
        profitZones, setProfitZones
    } = useAppContext();

    return (
        <Suspense fallback={<LoadingScreen />}>
            <Component
                onBack={() => navigate(-1)}
                config={trafficLightConfig}
                onSave={setTrafficLightConfig}
                zones={profitZones}
                onSaveZones={setProfitZones}
            />
        </Suspense>
    );
};

import { AnimatePresence, motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';

const AppContent = () => {
    const { isOperationMode, setIsOperationMode } = useAppContext();
    const location = useLocation();

    if (isOperationMode) {
        return (
            <div className="min-h-screen bg-transparent overflow-hidden">
                <OperationMode />
                {/* Floating button to return to Admin Mode */}
                <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsOperationMode(false)}
                    className="fixed top-4 right-4 w-12 h-12 bg-black border border-[#38F704]/30 rounded-full flex items-center justify-center shadow-lg z-[10000] overflow-hidden"
                >
                    <div className="w-8 h-8">
                        <KaduLogo />
                    </div>
                </motion.button>
            </div>
        );
    }

    const isAuthRoute = ['/', '/welcome', '/login'].includes(location.pathname);
    const content = (
        <div className="min-h-screen bg-[#09090b] text-white font-sans selection:bg-[#c0fd3f] selection:text-black overflow-x-hidden relative">
            {/* Background Blobs */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#c0fd3f]/5 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#d946ef]/5 rounded-full blur-[120px]"></div>
            </div>

            <div className="relative z-10 w-full min-h-screen">
                <AnimatePresence mode="popLayout" initial={false}>
                    <motion.div
                        key={location.pathname}
                        initial={{ opacity: 0, x: "30%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "-30%", position: 'absolute', width: '100%', top: 0, left: 0 }}
                        transition={{
                            type: 'spring',
                            stiffness: 300,
                            damping: 30,
                            opacity: { duration: 0.2 }
                        }}
                        className="w-full flex flex-col"
                    >
                        <Suspense fallback={<LoadingScreen />}>
                            <Routes location={location}>
                                <Route path="/" element={<SplashScreen />} />
                                <Route path="/welcome" element={<Welcome />} />
                                <Route path="/login" element={<Login />} />
                                <Route path="/dashboard" element={<Dashboard />} />
                                <Route path="/plans" element={<Plans />} />
                                <Route path="/settings" element={<Settings />} />
                                <Route path="/history" element={<History />} />
                                <Route path="/nearby-stations" element={<NearbyStations />} />
                                <Route path="/earnings-calculator" element={<EarningsCalculator />} />
                                <Route path="/popup-settings" element={<PopupSettings />} />
                                <Route path="/versus-comparison" element={<VersusComparison />} />
                                <Route path="/analysis-preview" element={<AnalysisPreview />} />
                                <Route path="/pdf-viewer" element={<PDFViewer />} />
                                <Route path="/edit-profile" element={<EditProfile />} />
                                <Route path="/new-expense" element={<NewExpense />} />

                                {/* Tools */}
                                <Route path="/tools/traffic-light" element={<ToolWrapper component={TrafficLightSettings} />} />
                                <Route path="/tools/vs-platform" element={<ToolWrapper component={VsPlatform} />} />
                                <Route path="/tools/spy-camera" element={<ToolWrapper component={SpyCameraSettings} />} />
                                <Route path="/tools/cherry-picker" element={<ToolWrapper component={CherryPickerSettings} />} />
                                <Route path="/tools/permissions" element={<ToolWrapper component={PermissionsSettings} />} />
                                <Route path="/tools/profit-zones" element={<ToolWrapper component={ProfitZones} />} />
                            </Routes>
                        </Suspense>
                    </motion.div>
                </AnimatePresence>
            </div>

            <FloatingMenu />
        </div>
    );

    if (isAuthRoute) {
        return content;
    }

    return (
        <PermissionsManager>
            {content}
        </PermissionsManager>
    );
};

const App = () => {
    return (
        <AppProvider>
            <Router>
                <AppContent />
            </Router>
        </AppProvider>
    );
};

export default App;
