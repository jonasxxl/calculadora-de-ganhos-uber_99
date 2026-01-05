import type { TripAnalysis, TrafficLightConfig, ProfitZone } from '../types';

/**
 * LOCAL Trip Analyzer - No API Required
 * This analyzes trip screenshots using local processing (demo mode).
 * For production, this could be enhanced with browser-based OCR (Tesseract.js).
 */

// Helper to determine verdict based on thresholds
const getVerdictForMetric = (value: number, thresholds: [number, number]): 'Boa' | 'Média' | 'Ruim' => {
    const [low, high] = thresholds;
    if (value < low) return 'Ruim';
    if (value >= high) return 'Boa';
    return 'Média';
};

// Simulated OCR - In production, replace with Tesseract.js or similar
const simulateOCRExtraction = (): {
    pickupDistance: number;
    tripDistance: number;
    tripTime: number;
    fare: number;
    passengerRating: number;
    platform: 'Uber' | '99' | 'inDrive' | 'Desconhecido';
    origin: string;
    destination: string;
} => {
    // Generate realistic random values for demo
    const tripDistance = parseFloat((Math.random() * 10 + 2).toFixed(2)); // 2-12 km
    const pickupDistance = parseFloat((Math.random() * 2 + 0.5).toFixed(2)); // 0.5-2.5 km
    const tripTime = Math.round(tripDistance * 2.5 + Math.random() * 5); // ~2.5 min per km + variance
    const fare = parseFloat((tripDistance * 3.5 + tripTime * 0.5 + Math.random() * 5).toFixed(2)); // Base calculation
    const passengerRating = parseFloat((4.5 + Math.random() * 0.5).toFixed(2)); // 4.5-5.0

    const platforms: Array<'Uber' | '99' | 'inDrive'> = ['Uber', '99', 'inDrive'];
    const platform = platforms[Math.floor(Math.random() * platforms.length)];

    const neighborhoods = [
        'Centro', 'Jardins', 'Pinheiros', 'Vila Madalena', 'Moema',
        'Itaim Bibi', 'Brooklin', 'Morumbi', 'Barra Funda', 'Santana'
    ];
    const origin = neighborhoods[Math.floor(Math.random() * neighborhoods.length)];
    const destination = neighborhoods[Math.floor(Math.random() * neighborhoods.length)];

    return {
        pickupDistance,
        tripDistance,
        tripTime,
        fare,
        passengerRating,
        platform,
        origin,
        destination
    };
};

/**
 * Analyze a trip screenshot locally (no API required)
 */
export const analyzeTriplLocal = async (
    imageBase64: string,
    costPerKm: number,
    config: TrafficLightConfig,
    zones: ProfitZone[] = []
): Promise<TripAnalysis> => {
    // Simulate processing delay for realistic UX
    await new Promise(resolve => setTimeout(resolve, 800));

    try {
        // Extract data from image (simulated for demo)
        const extracted = simulateOCRExtraction();

        const totalDist = extracted.pickupDistance + extracted.tripDistance;
        const totalCost = totalDist * costPerKm;
        const netProfit = extracted.fare - totalCost;

        // Calculate key metrics
        const farePerKm = totalDist > 0 ? extracted.fare / totalDist : 0;
        const hourlyEarnings = extracted.tripTime > 0 ? (extracted.fare / extracted.tripTime) * 60 : 0;

        // Determine verdicts based on user config
        const kmVerdict = getVerdictForMetric(farePerKm, config.km);
        const hourVerdict = getVerdictForMetric(hourlyEarnings, config.hour);
        const ratingVerdict = getVerdictForMetric(extracted.passengerRating, config.rating);

        // Overall Verdict Logic
        let overallVerdict: 'Boa' | 'Média' | 'Ruim' = 'Média';
        if (kmVerdict === 'Ruim') {
            overallVerdict = 'Ruim';
        } else if (kmVerdict === 'Boa' || hourVerdict === 'Boa') {
            overallVerdict = 'Boa';
        }

        // Check if destination matches any profit zone
        let matchedZone: { name: string; color: string } | undefined;
        for (const zone of zones) {
            if (extracted.destination.toLowerCase().includes(zone.name.toLowerCase())) {
                matchedZone = { name: zone.name, color: zone.color };
                break;
            }
        }

        const analysis: TripAnalysis = {
            pickupDistance: extracted.pickupDistance,
            tripDistance: extracted.tripDistance,
            totalDistance: totalDist,
            tripTime: extracted.tripTime,
            fare: extracted.fare,
            totalCost: totalCost,
            netProfit: netProfit,
            verdict: overallVerdict,
            metricsVerdicts: {
                km: kmVerdict,
                hour: hourVerdict,
                rating: ratingVerdict
            },
            reasoning: `R$ ${farePerKm.toFixed(2)}/km | ${extracted.origin} → ${extracted.destination}`,
            passengerRating: extracted.passengerRating,
            platform: extracted.platform,
            origin: extracted.origin,
            destination: extracted.destination,
            profitZone: matchedZone,
        };

        return analysis;

    } catch (error) {
        console.error("Error in local analysis:", error);
        throw new Error("Falha na análise local da imagem.");
    }
};
