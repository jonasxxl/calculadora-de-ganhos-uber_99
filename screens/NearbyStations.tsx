import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { MapContainer, TileLayer, Marker, Popup, useMap, Polyline } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
import MarkerClusterGroup from 'react-leaflet-cluster';
import { motion, AnimatePresence } from 'framer-motion';
import { fuelService, FuelPriceUpdate } from '../services/fuelService';
import { ExpenseControlBanner } from '../components/ExpenseControlBanner';

// Polyline Decoder Utility
const decodePolyline = (encoded: string) => {
    let points: [number, number][] = [];
    let index = 0, len = encoded.length;
    let lat = 0, lng = 0;

    while (index < len) {
        let b, shift = 0, result = 0;
        do {
            b = encoded.charCodeAt(index++) - 63;
            result |= (b & 0x1f) << shift;
            shift += 5;
        } while (b >= 0x20);
        let dlat = ((result & 1) ? ~(result >> 1) : (result >> 1));
        lat += dlat;

        shift = 0;
        result = 0;
        do {
            b = encoded.charCodeAt(index++) - 63;
            result |= (b & 0x1f) << shift;
            shift += 5;
        } while (b >= 0x20);
        let dlng = ((result & 1) ? ~(result >> 1) : (result >> 1));
        lng += dlng;

        points.push([lat / 1e5, lng / 1e5]);
    }
    return points;
};

// Helper to calculate distance
const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371e3;
    const φ1 = lat1 * Math.PI / 180;
    const φ2 = lat2 * Math.PI / 180;
    const Δφ = (lat2 - lat1) * Math.PI / 180;
    const Δλ = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) + Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
};

// Custom Markers
const createCustomMarker = (price: number | undefined, status: string, logo: string, isBest: boolean) => {
    const displayPrice = price ? `R$ ${price.toFixed(2).replace('.', ',')}` : 'Consultar';

    let color = '#71717a'; // Gray
    if (status === 'green') color = '#00E676';
    if (status === 'yellow') color = '#fbbf24';
    if (status === 'red') color = '#f87171';
    if (isBest) color = '#00E676';

    const textClass = (status === 'green' || isBest) ? 'text-black' : 'text-white';

    return L.divIcon({
        className: 'custom-leaflet-marker',
        html: `
            <div class="flex flex-col items-center group/marker">
                ${isBest ? '<div class="marker-pulse"></div>' : ''}
                <div class="absolute -top-10 px-2.5 py-1 rounded-lg shadow-lg whitespace-nowrap z-30 transition-all backdrop-blur-md border border-white/20 text-[11px] font-extrabold flex items-center gap-1.5" style="background-color: ${color}cc; color: ${textClass === 'text-black' ? '#000' : '#fff'}">
                    ${displayPrice}
                    ${isBest ? '<span class="material-symbols-outlined text-[10px] icon-filled">verified</span>' : ''}
                    <div class="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45" style="background-color: ${color}cc"></div>
                </div>
                <div class="size-10 bg-black rounded-full p-1 shadow-xl border-2 relative z-20 transition-all group-hover/marker:scale-110" style="border-color: ${color}">
                    <div class="w-full h-full bg-white rounded-full flex items-center justify-center overflow-hidden">
                        <div class="w-full h-full bg-contain bg-center bg-no-repeat" style="background-image: url('${logo}')"></div>
                    </div>
                </div>
            </div>
        `,
        iconSize: [40, 40],
        iconAnchor: [20, 20]
    });
};

const createUserMarker = () => {
    return L.divIcon({
        className: 'user-marker',
        html: `
            <div class="relative flex items-center justify-center">
                <div class="absolute size-4 bg-[#2979FF] rounded-full border-2 border-white shadow-lg z-10"></div>
                <div class="size-16 bg-[#2979FF]/20 rounded-full animate-pulse"></div>
            </div>
        `,
        iconSize: [64, 64],
        iconAnchor: [32, 32]
    });
};

// Skeleton Loader Component
const StationSkeleton = () => (
    <div className="bg-[#161b18]/40 rounded-[22px] p-4 border border-white/5 mb-3 animate-pulse">
        <div className="flex items-start gap-3.5">
            <div className="shrink-0 bg-white/5 rounded-xl w-14 h-14"></div>
            <div className="flex-1 space-y-2 py-1">
                <div className="h-4 bg-white/5 rounded w-3/4"></div>
                <div className="h-3 bg-white/5 rounded w-1/2"></div>
                <div className="h-2 bg-white/5 rounded w-1/4"></div>
            </div>
            <div className="w-16 h-8 bg-white/5 rounded-lg"></div>
        </div>
    </div>
);

const RecenterMap = ({ coords }: { coords: [number, number] }) => {
    const map = useMap();
    useEffect(() => {
        map.setView(coords, 15);
    }, [coords, map]);
    return null;
};

// Generic logos based on brand name
const getStationLogo = (name: string = '') => {
    const n = name.toLowerCase();
    if (n.includes('shell')) return 'https://upload.wikimedia.org/wikipedia/en/thumb/e/e8/Shell_logo.svg/1200px-Shell_logo.svg.png';
    if (n.includes('ipiranga')) return 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Ipiranga_logo.svg/2560px-Ipiranga_logo.svg.png';
    if (n.includes('br') || n.includes('petrobras')) return 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Petrobras_logo.svg/1200px-Petrobras_logo.svg.png';
    if (n.includes('ale')) return 'https://upload.wikimedia.org/wikipedia/commons/b/b3/Ale_Combust%C3%ADveis_logo.png';
    return 'https://cdn-icons-png.flaticon.com/512/2933/2933881.png'; // Generic gas pump
};

export const NearbyStations = () => {
    const navigate = useNavigate();
    const [selectedFuel, setSelectedFuel] = useState('Gasolina');
    const [odometer, setOdometer] = useState('');
    const [pricePerLiter, setPricePerLiter] = useState('');
    const [totalValue, setTotalValue] = useState('');
    const [fuelType, setFuelType] = useState('Gasolina');
    const [isSheetOpen, setIsSheetOpen] = useState(false);
    const [selectedStationIndex, setSelectedStationIndex] = useState<number | null>(null);
    const [communityPrices, setCommunityPrices] = useState<Record<string, FuelPriceUpdate>>({});
    const [realStations, setRealStations] = useState<any[]>([]);
    const [loadingStations, setLoadingStations] = useState(false);
    const [rating, setRating] = useState(0);
    const [notes, setNotes] = useState('');
    const mapRef = useRef<L.Map | null>(null);
    const [mapBounds, setMapBounds] = useState<L.LatLngBounds | null>(null);
    const [routePoints, setRoutePoints] = useState<[number, number][]>([]);

    // Map & Location - Default SP but will update
    const [userLoc, setUserLoc] = useState<[number, number]>([-23.5505, -46.6333]);
    const { userName, addRefuel } = useAppContext();

    // Fetch User Location
    useEffect(() => {
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    setUserLoc([pos.coords.latitude, pos.coords.longitude]);
                },
                (err) => console.log('Error getting location', err),
                { enableHighAccuracy: true }
            );
        }
    }, []);

    // Fetch Real Stations using Overpass API
    // Viewport Filtering Logic: Only fetch what's visible (or within 5km of center)
    useEffect(() => {
        const fetchStations = async () => {
            if (!userLoc) return;
            setLoadingStations(true);
            try {
                const searchCenter = mapBounds ? mapBounds.getCenter() : { lat: userLoc[0], lng: userLoc[1] };
                const radius = 5000; // 5km radius based on high performance checklist

                const query = `
                    [out:json][timeout:15];
                    (
                      node["amenity"="fuel"](around:${radius},${searchCenter.lat},${searchCenter.lng});
                      way["amenity"="fuel"](around:${radius},${searchCenter.lat},${searchCenter.lng});
                    );
                    out body;
                    >;
                    out skel qt;
                `;
                const response = await fetch(`https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`);
                const data = await response.json();

                const stations = data.elements
                    .filter((el: any) => el.lat && el.lon && el.tags && (el.tags.name || el.tags.brand))
                    .map((el: any) => ({
                        id: el.id,
                        name: el.tags.name || el.tags.brand || 'Posto Sem Nome',
                        address: el.tags['addr:street'] ? `${el.tags['addr:street']}, ${el.tags['addr:housenumber'] || ''}` : 'Endereço não disponível',
                        coords: [el.lat, el.lon] as [number, number],
                        logo: getStationLogo(el.tags.name || el.tags.brand),
                        distance: (calculateDistance(userLoc[0], userLoc[1], el.lat, el.lon) / 1000).toFixed(1) + 'km',
                        rawDistance: calculateDistance(userLoc[0], userLoc[1], el.lat, el.lon)
                    }))
                    .sort((a: any, b: any) => a.rawDistance - b.rawDistance);

                setRealStations(stations.slice(0, 30)); // Allow more stations now that we have clustering
            } catch (error) {
                console.error("Failed to fetch stations", error);
            } finally {
                setLoadingStations(false);
            }
        };

        const timeoutId = setTimeout(fetchStations, 200); // Reduced from 500ms for faster feedback
        return () => clearTimeout(timeoutId);
    }, [userLoc, mapBounds]);

    // Map Events Component
    const MapEvents = () => {
        const map = useMap();
        useEffect(() => {
            if (!map) return;
            mapRef.current = map;
            const handleMove = () => setMapBounds(map.getBounds());
            map.on('moveend', handleMove);
            return () => { map.off('moveend', handleMove); };
        }, [map]);
        return null;
    };

    // Fetch Route when station is selected
    useEffect(() => {
        const fetchRoute = async () => {
            if (selectedStationIndex === null || !displayStations[selectedStationIndex]) {
                setRoutePoints([]);
                return;
            }

            const station = displayStations[selectedStationIndex];
            try {
                const response = await fetch(`https://router.project-osrm.org/route/v1/driving/${userLoc[1]},${userLoc[0]};${station.coords[1]},${station.coords[0]}?overview=full&geometries=polyline`);
                const data = await response.json();

                if (data.routes && data.routes.length > 0) {
                    const points = decodePolyline(data.routes[0].geometry);
                    setRoutePoints(points);
                }
            } catch (error) {
                console.error("Failed to fetch route", error);
                // Fallback to straight line if API fails
                setRoutePoints([userLoc, station.coords]);
            }
        };

        fetchRoute();
    }, [selectedStationIndex, userLoc]);

    // Fetch Prices from Firebase
    useEffect(() => {
        const fetchPrices = async () => {
            const updates = await fuelService.getRecentUpdates();
            const priceMap: Record<string, FuelPriceUpdate> = {};
            updates.forEach(update => {
                const mapKey = `${update.stationName}_${update.fuelType}`;
                if (!priceMap[mapKey]) {
                    priceMap[mapKey] = update;
                }
            });
            setCommunityPrices(priceMap);
        };
        fetchPrices();
    }, [selectedFuel]);

    // Merge Real Stations with Prices
    const displayStations = realStations.map(s => {
        // Try mapping by name or potential ID from OSM
        const priceData = communityPrices[`${s.name}_${selectedFuel}`];
        return {
            ...s,
            price: priceData ? priceData.price : undefined,
            rating: priceData ? (priceData.rating || 3.0) : (Math.floor(Math.random() * 2) + 3),
            updatedAt: priceData ? priceData.timestamp : null,
            confirmedBy: priceData ? (priceData.confirmedCount || 1) : 0,
            isBestPrice: false
        };
    });

    // Strategy Logic: Traffic Light (Semáforo)
    const stationsWithPrice = displayStations.filter(s => s.price);
    const avgPrice = stationsWithPrice.length > 0
        ? stationsWithPrice.reduce((acc, curr) => acc + curr.price!, 0) / stationsWithPrice.length
        : 5.50; // Fallback average

    displayStations.forEach(s => {
        if (s.price) {
            if (s.price < avgPrice * 0.98) s.status = 'green';
            else if (s.price > avgPrice * 1.02) s.status = 'red';
            else s.status = 'yellow';
        } else {
            s.status = 'none';
        }
    });

    // Best Price logic
    const minPrice = stationsWithPrice.length > 0 ? Math.min(...stationsWithPrice.map(s => s.price!)) : null;
    displayStations.forEach(s => {
        if (s.price === minPrice) s.isBestPrice = true;
    });

    // Form logic
    const handleMoneyMask = (value: string, setter: (v: string) => void) => {
        let cleanValue = value.replace(/\D/g, '');
        if (cleanValue === '') { setter(''); return; }
        let intVal = parseInt(cleanValue, 10);
        let formatted = (intVal / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        setter(formatted);
    };

    const parseFormattedValue = (val: string) => val ? parseFloat(val.replace(/\./g, '').replace(',', '.')) : 0;

    // Calculation Logic: update liters when total or price changes, OR update total when liters changes
    // To avoid circular dependencies, we'll use a manual update approach or check which field was last edited.
    const [lastEdited, setLastEdited] = useState<'total' | 'liters' | 'price'>('total');

    const updateCalculations = (field: 'total' | 'liters' | 'price', value: string) => {
        const p = field === 'price' ? parseFormattedValue(value) : parseFormattedValue(pricePerLiter);
        const t = field === 'total' ? parseFormattedValue(value) : parseFormattedValue(totalValue);
        const l = field === 'liters' ? parseFormattedValue(value) : parseFormattedValue(calculatedLitersValue);

        if (field === 'price' || field === 'total') {
            if (p > 0 && t > 0) {
                // Don't update state directly here as it might trigger loops, 
                // but the UI will show calculatedLiters based on current price/total state
            }
        }
    };

    const calculatedLitersValue = (parseFormattedValue(totalValue) && parseFormattedValue(pricePerLiter))
        ? (parseFormattedValue(totalValue) / parseFormattedValue(pricePerLiter)).toFixed(2).replace('.', ',') : '0,00';

    const [dateTime, setDateTime] = useState(new Date().toISOString().slice(0, 16));

    const handleConfirm = () => {
        const station = selectedStationIndex !== null ? displayStations[selectedStationIndex] : null;
        const newRefuel = {
            id: Date.now().toString(),
            date: new Date(dateTime).toLocaleString('pt-BR'),
            fuelType,
            odometer,
            pricePerLiter,
            totalValue,
            liters: calculatedLitersValue,
            stationName: station ? station.name : 'Posto Manual',
            address: station ? station.address : ''
        };

        // Save to Firebase (Collaborative)
        addRefuel(newRefuel);

        // Save to Firebase (Collaborative)
        if (station) {
            fuelService.updatePrice({
                stationId: station.id.toString(),
                stationName: station.name,
                fuelType: fuelType,
                price: parseFormattedValue(pricePerLiter),
                userName: userName || 'Motorista',
                coords: { lat: station.coords[0], lng: station.coords[1] },
                rating: rating
            });
        }

        setIsSheetOpen(false);
        setOdometer(''); setTotalValue(''); setPricePerLiter(''); setRating(0); setNotes('');
    };

    const handleNavigate = (e: React.MouseEvent, station: any) => {
        e.stopPropagation();
        const url = `https://www.google.com/maps/dir/?api=1&destination=${station.coords[0]},${station.coords[1]}`;
        window.open(url, '_blank');
    };

    // Gesture State
    const [dragY, setDragY] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const startY = useRef(0);

    const handleDragStart = (y: number) => { setIsDragging(true); startY.current = y; };
    const handleDragMove = (y: number) => { if (!isDragging) return; const delta = y - startY.current; if (delta > 0) setDragY(delta); };
    const handleDragEnd = () => { setIsDragging(false); if (dragY > 100) setIsSheetOpen(false); setDragY(0); };

    return (
        <div className="bg-[#0B120D] text-white min-h-screen flex flex-col font-display overflow-hidden relative pb-10">
            {/* Header */}
            <header className="shrink-0 flex items-center px-5 py-4 justify-between z-10 bg-[#0B120D]/80 backdrop-blur-xl border-b border-white/5 safe-area-top">
                <div className="flex items-center gap-3">
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => navigate(-1)}
                        className="flex items-center justify-center rounded-xl w-9 h-9 bg-white/5 text-white hover:bg-white/10 transition-all border border-white/5"
                    >
                        <span className="material-symbols-outlined text-[20px]">arrow_back</span>
                    </motion.button>
                    <div>
                        <h2 className="text-base font-bold text-white tracking-tight">Postos Próximos</h2>
                        <div className="flex items-center gap-1.5 opacity-60">
                            <span className="material-symbols-outlined text-[12px] text-[#13ec5b]">location_on</span>
                            <span className="text-[10px] uppercase font-black tracking-widest">Localização Real</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Map */}
            <div className="px-5 mt-4 mb-6 relative z-0">
                <div className="w-full h-80 rounded-[32px] overflow-hidden relative shadow-2xl border border-white/10 bg-[#161b18] group">
                    {userLoc && (
                        <MapContainer
                            center={userLoc}
                            zoom={15}
                            style={{ height: '100%', width: '100%' }}
                            zoomControl={false}
                            attributionControl={false}
                            preferCanvas={true}
                            updateWhenIdle={false}
                            updateWhenZooming={true}
                            zoomAnimation={true}
                            fadeAnimation={true}
                            markerZoomAnimation={true}
                        >
                            <TileLayer
                                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                                subdomains='abcd'
                                detectRetina={true}
                                keepBuffer={4}
                                crossOrigin={true}
                            />
                            <RecenterMap coords={userLoc} />
                            <MapEvents />
                            <Marker position={userLoc} icon={createUserMarker()} />

                            <MarkerClusterGroup
                                chunkedLoading
                                maxClusterRadius={30}
                                disableClusteringAtZoom={15}
                                showCoverageOnHover={false}
                                spiderfyOnMaxZoom={true}
                                removeOutsideVisibleBounds={true}
                                animate={true}
                            >
                                {displayStations.map((station, i) => (
                                    <Marker
                                        key={station.id}
                                        position={station.coords}
                                        icon={createCustomMarker(station.price, station.status, station.logo, station.isBestPrice)}
                                        eventHandlers={{ click: () => setSelectedStationIndex(i) }}
                                    />
                                ))}
                            </MarkerClusterGroup>

                            {routePoints.length > 0 && (
                                <Polyline
                                    positions={routePoints}
                                    color="#00E676"
                                    weight={8}
                                    opacity={1}
                                    lineJoin="round"
                                    className="route-polyline"
                                />
                            )}
                        </MapContainer>
                    )}

                    <div className="absolute bottom-4 left-4 z-[1000]">
                        <div className="bg-black/70 backdrop-blur-md text-white px-4 py-2 rounded-2xl text-[11px] font-bold border border-white/10 flex items-center gap-2 shadow-xl">
                            <span className="w-2 h-2 rounded-full bg-[#00E676] animate-pulse"></span>
                            ONLINE
                        </div>
                    </div>
                </div>
            </div>

            {/* Expense Banner */}
            <div className="px-5 mb-8">
                <ExpenseControlBanner />
            </div>

            {/* Filter Chips */}
            <div className="shrink-0 mb-6 px-5 flex gap-2 overflow-x-auto no-scrollbar">
                {['Gasolina', 'Etanol', 'Diesel', 'GNV'].map(fuel => (
                    <button key={fuel} onClick={() => setSelectedFuel(fuel)} className={`h-10 px-6 rounded-full transition-all text-[12px] uppercase font-bold tracking-wider ${selectedFuel === fuel ? 'bg-[#13ec5b] text-black' : 'bg-white/5 text-white/60'}`}>{fuel}</button>
                ))}
            </div>

            {/* List */}
            <main className="flex-1 overflow-y-auto px-5 pb-40 space-y-4 no-scrollbar safe-area-bottom">
                <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xs font-black text-white/30 uppercase tracking-[0.2em] ml-1">Postos Reais ({displayStations.length})</h3>
                    <div className="flex gap-2">
                        <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={() => navigate('/history')}
                            className="flex items-center gap-2 bg-[#13ec5b] text-[#050A07] px-4 py-2 rounded-xl text-xs font-black shadow-lg shadow-[#13ec5b]/20 active:scale-95 transition-all"
                        >
                            <span className="material-symbols-outlined text-[18px]">show_chart</span> HISTÓRICO
                        </motion.button>
                        <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setIsSheetOpen(true)}
                            className="flex items-center gap-2 bg-[#13ec5b] text-[#050A07] px-4 py-2 rounded-xl text-xs font-black shadow-lg shadow-[#13ec5b]/20 active:scale-95 transition-all"
                        >
                            <span className="material-symbols-outlined text-[18px]">add_circle</span> ABASTECER
                        </motion.button>
                    </div>
                </div>

                <AnimatePresence mode="popLayout">
                    {loadingStations ? (
                        Array(5).fill(0).map((_, i) => <StationSkeleton key={i} />)
                    ) : displayStations.length === 0 ? (
                        <div className="py-20 text-center opacity-50">
                            <span className="material-symbols-outlined text-4xl mb-2">wrong_location</span>
                            <p className="text-sm font-bold">Nenhum posto encontrado por perto.</p>
                        </div>
                    ) : (
                        displayStations.map((station, i) => (
                            <motion.div
                                key={station.id}
                                layout
                                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.3, delay: i * 0.05 }}
                                onClick={() => setSelectedStationIndex(i)}
                                className={`relative bg-[#161b18]/40 rounded-[22px] p-4 border transition-all cursor-pointer overflow-hidden ${selectedStationIndex === i ? 'border-[#00E676] bg-[#00E676]/[0.08] shadow-lg shadow-[#00E676]/5' : 'border-white/5 hover:border-white/10'} mb-3`}
                            >
                                {/* Status Indicator Bar */}
                                {station.price && (
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: '128px' }}
                                        className={`absolute top-0 right-0 h-1 ${station.status === 'green' ? 'bg-[#00E676]' : station.status === 'red' ? 'bg-red-500' : 'bg-yellow-400'}`}
                                    ></motion.div>
                                )}

                                <div className="flex items-start gap-3.5">
                                    <div className="shrink-0 bg-[#242926] rounded-xl p-1.5 w-14 h-14 flex items-center justify-center border border-white/5 relative">
                                        <div className="w-full h-full bg-contain bg-center bg-no-repeat rounded-lg" style={{ backgroundImage: `url('${station.logo}')`, backgroundColor: 'white' }}></div>
                                        {station.isBestPrice && (
                                            <div className="absolute -top-1.5 -right-1.5 bg-[#00E676] text-black rounded-full p-0.5 shadow-lg">
                                                <span className="material-symbols-outlined text-[10px] icon-filled">verified</span>
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1 min-w-0 pr-20">
                                        <h4 className="text-white font-bold text-base truncate mt-0.5">{station.name}</h4>
                                        <div className="flex items-center gap-1 mt-0.5">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <span key={star} className={`material-symbols-outlined text-[12px] ${star <= (station.rating || 0) ? 'text-[#00E676] icon-filled' : 'text-white/20'}`}>star</span>
                                            ))}
                                            <span className="text-[10px] text-white/40 font-bold ml-1">({station.rating || '-'}.0)</span>

                                            {station.confirmedBy > 0 && (
                                                <span className="flex items-center gap-0.5 bg-[#00E676]/10 text-[#00E676] text-[8px] font-black px-1.5 py-0.5 rounded-full ml-1 uppercase">
                                                    <span className="material-symbols-outlined text-[8px] icon-filled">person</span> {station.confirmedBy} Verificaram
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-white/40 text-[11px] font-bold truncate mt-1">{station.address} • <span className="text-[#00E676] opacity-80">{station.distance}</span></p>
                                    </div>
                                    <div className="absolute top-4 right-4 text-right">
                                        <div className={`flex flex-col items-end transition-colors duration-400 ${station.price ? (station.status === 'green' ? 'text-[#00E676]' : station.status === 'red' ? 'text-red-400' : 'text-yellow-400') : 'text-white/30'}`}>
                                            <div className="flex items-baseline gap-1">
                                                <span className="text-[11px] font-black opacity-40">R$</span>
                                                <span className="text-xl font-black tracking-tight">{station.price ? station.price.toFixed(2).replace('.', ',') : '---'}</span>
                                            </div>
                                            {station.updatedAt && (
                                                <span className="text-[8px] font-bold opacity-40 uppercase tracking-tighter">Hoje às {new Date(station.updatedAt.seconds * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between mt-4">
                                    <div className="flex gap-2">
                                        <div className="bg-white/5 px-2.5 py-1.5 rounded-lg text-[10px] font-bold text-white/50 flex items-center gap-2 border border-white/5 transition-all hover:bg-white/10">
                                            <span className="material-symbols-outlined text-[14px]">coffee</span> Loja
                                        </div>
                                        <div className="bg-white/5 px-2.5 py-1.5 rounded-lg text-[10px] font-bold text-white/50 flex items-center gap-2 border border-white/5 transition-all hover:bg-white/10">
                                            <span className="material-symbols-outlined text-[14px]">local_parking</span> Estacionamento
                                        </div>
                                    </div>
                                    <motion.button
                                        whileHover={{ x: 3 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={(e) => handleNavigate(e, station)}
                                        className="flex items-center gap-2 text-white font-bold text-[13px] hover:text-[#00E676] transition-colors pr-1"
                                    >
                                        Navegar <span className="material-symbols-outlined text-[18px] icon-filled rotate-45">near_me</span>
                                    </motion.button>
                                </div>
                            </motion.div>
                        ))
                    )}
                </AnimatePresence>
            </main>

            {/* Action Sheet (Simplified for brevity, logic kept) */}
            <div className={`fixed bottom-0 left-0 w-full z-[1001] transition-transform duration-300 ${isSheetOpen ? 'translate-y-0' : 'translate-y-full'}`}>
                <div className="bg-[#121212] rounded-t-[40px] p-8 border-t border-white/10 pb-20 shadow-2xl safe-area-bottom relative">
                    <button onClick={() => setIsSheetOpen(false)} className="absolute top-3 left-1/2 -translate-x-1/2 w-12 h-1.5 bg-white/20 rounded-full"></button>

                    <div className="flex justify-between items-center mb-6 mt-2">
                        <h3 className="text-xl font-black text-white">Registrar Abastecimento</h3>
                        <button className="flex items-center gap-2 bg-white/5 p-2 px-3 rounded-xl border border-white/10 hover:bg-white/10 transition-all text-[#00E676]">
                            <span className="material-symbols-outlined text-[20px]">receipt_long</span>
                            <span className="text-[10px] font-black uppercase tracking-wider">Ler Nota</span>
                        </button>
                    </div>

                    <div className="space-y-6">
                        <div className="flex gap-2 bg-white/5 p-1 rounded-2xl">
                            {['Gasolina', 'Etanol', 'Diesel', 'GNV'].map(f => (
                                <button key={f} onClick={() => setFuelType(f)} className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${fuelType === f ? 'bg-[#00E676] text-black shadow-lg shadow-[#00E676]/20' : 'text-white/40 hover:text-white/60'}`}>{f}</button>
                            ))}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {/* Row 1: Km Atual + Preço Litro */}
                            <div className="bg-white/5 rounded-2xl p-4 border border-white/5 focus-within:border-[#00E676]/30 transition-all">
                                <label className="text-[9px] uppercase font-black text-white/30 tracking-widest mb-1 block">Km Atual</label>
                                <div className="flex items-center gap-2">
                                    <span className="material-symbols-outlined text-white/20 text-lg">speed</span>
                                    <input type="tel" value={odometer} onChange={(e) => setOdometer(e.target.value)} placeholder="000.000" className="bg-transparent text-white text-xl font-black w-full outline-none" />
                                </div>
                            </div>
                            <div className="bg-white/5 rounded-2xl p-4 border border-white/5 focus-within:border-[#00E676]/30 transition-all">
                                <label className="text-[9px] uppercase font-black text-white/30 tracking-widest mb-1 block">Preço / Litro</label>
                                <div className="flex items-center gap-2">
                                    <input type="tel" value={pricePerLiter} onChange={(e) => handleMoneyMask(e.target.value, setPricePerLiter)} placeholder="0,00" className="bg-transparent text-white text-xl font-black w-full outline-none" />
                                    <span className="material-symbols-outlined text-white/20 text-lg">edit</span>
                                </div>
                            </div>

                            {/* Row 2: Valor Total + Litros */}
                            <div className="bg-white/5 rounded-2xl p-4 border border-white/5 focus-within:border-[#00E676]/50 transition-all ring-1 ring-[#00E676]/10">
                                <label className="text-[9px] uppercase font-black text-[#00E676] tracking-widest mb-1 block">Valor Total Pagamento</label>
                                <div className="flex items-center gap-1">
                                    <span className="text-[#00E676] font-black mr-1">R$</span>
                                    <input type="tel" value={totalValue} onChange={(e) => handleMoneyMask(e.target.value, setTotalValue)} placeholder="0,00" className="bg-transparent text-[#00E676] text-xl font-black w-full outline-none" />
                                </div>
                            </div>
                            <div className="bg-white/5 rounded-2xl p-4 border border-white/5 relative">
                                <label className="text-[9px] uppercase font-black text-white/30 tracking-widest mb-1 block">Litros Calculados</label>
                                <div className="text-white text-xl font-black flex items-baseline gap-1">
                                    {calculatedLitersValue}
                                    <span className="text-[10px] text-white/20 font-bold uppercase">LTS</span>
                                </div>
                                <div className="absolute top-2 right-2">
                                    <span className="material-symbols-outlined text-white/10 text-sm">calculate</span>
                                </div>
                            </div>

                            {/* Row 3: Data e Hora */}
                            <div className="col-span-2 bg-white/5 rounded-2xl p-4 border border-white/5 focus-within:border-[#00E676]/30 transition-all">
                                <label className="text-[9px] uppercase font-black text-white/30 tracking-widest mb-1 block">Data e Hora do Abastecimento</label>
                                <div className="flex items-center gap-3">
                                    <span className="material-symbols-outlined text-white/20 text-lg">calendar_today</span>
                                    <input
                                        type="datetime-local"
                                        value={dateTime}
                                        onChange={(e) => setDateTime(e.target.value)}
                                        className="bg-transparent text-white text-base font-bold w-full outline-none [color-scheme:dark]"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Rating Section */}
                        <div className="pt-2">
                            <label className="text-[11px] font-bold text-white/60 mb-2 block">Avalie do Posto</label>
                            <div className="flex gap-2 mb-4">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                        key={star}
                                        onClick={() => setRating(star)}
                                        className={`material-symbols-outlined text-3xl transition-all ${star <= rating ? 'text-[#00E676] icon-filled scale-110' : 'text-white/10 hover:text-white/30'}`}
                                    >
                                        star
                                    </button>
                                ))}
                            </div>
                            <div className="bg-white/5 rounded-2xl p-3 border border-white/5">
                                <input
                                    type="text"
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                    placeholder="Adicionar Observação..."
                                    className="bg-transparent text-white text-sm w-full outline-none"
                                />
                            </div>
                        </div>

                        <button onClick={handleConfirm} className="w-full bg-[#00E676] text-black font-black py-4 rounded-[22px] text-lg shadow-lg shadow-[#00E676]/20 active:scale-[0.98] transition-all uppercase tracking-widest">SALVAR ABASTECIMENTO</button>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .custom-leaflet-marker { background: none !important; border: none !important; }
                .user-marker { background: none !important; border: none !important; }
                .leaflet-container { background: #161b18 !important; }
                .marker-cluster-small, .marker-cluster-medium, .marker-cluster-large {
                    background-color: rgba(192, 253, 63, 0.4) !important;
                }
                .marker-cluster-small div, .marker-cluster-medium div, .marker-cluster-large div {
                    background-color: #c0fd3f !important;
                    color: #000 !important;
                    font-weight: 800 !important;
                }
            `}} />
        </div>
    );
};
