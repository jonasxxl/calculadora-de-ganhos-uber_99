import { GoogleGenAI, Type } from "@google/genai";
import type { TripAnalysis, GasStation, TrafficLightConfig, ProfitZone } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const tripResponseSchema = {
  type: Type.OBJECT,
  properties: {
    pickupDistance: { type: Type.STRING, description: 'Distância para buscar o passageiro em km (ex: "1.2" ou "1,2"). Se não houver, retorne "0".' },
    tripDistance: { type: Type.STRING, description: 'Distância da viagem com o passageiro em km (ex: "5.4" ou "5,4").' },
    tripTime: { type: Type.STRING, description: 'Tempo total estimado da viagem em minutos (ex: "14" ou "14 min").' },
    fare: { type: Type.STRING, description: 'Valor total a ser recebido pela viagem em R$ (ex: "25.34" ou "R$25,34").' },
    passengerRating: { type: Type.STRING, description: 'A nota (avaliação) do passageiro. (ex: "4.87"). Se não visível, retorne "5.0".' },
    platform: { type: Type.STRING, description: 'A plataforma da corrida: "Uber", "99", ou "inDrive".' },
    origin: { type: Type.STRING, description: 'Endereço de origem (embarque). Ex: "Rua X, Bairro Y".' },
    destination: { type: Type.STRING, description: 'Endereço de destino (desembarque). Ex: "Av Z, Centro".' },
    reasoning: { type: Type.STRING, description: 'Breve descrição do trajeto (ex: "Viagem curta do centro para zona norte").' },
    profitZone: {
      type: Type.OBJECT,
      description: 'Opcional. Preencha APENAS se o endereço de destino corresponder a uma das zonas fornecidas no prompt.',
      properties: {
        name: { type: Type.STRING, description: 'Nome da zona correspondente.' },
        color: { type: Type.STRING, description: 'Cor hex da zona correspondente.' }
      },
    },
  },
  required: ['pickupDistance', 'tripDistance', 'tripTime', 'fare', 'passengerRating', 'platform'],
};

const gasStationSchema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING, description: 'Nome do posto.' },
    brand: { type: Type.STRING, description: 'Bandeira do posto.' },
    price: { type: Type.STRING, description: 'Preço.' },
    distance: { type: Type.STRING, description: 'Distância.' },
    highlight: { type: Type.STRING, description: 'Destaque.' },
  },
  required: ['name', 'brand', 'price', 'distance'],
};

const gasStationsResponseSchema = {
  type: Type.ARRAY,
  items: gasStationSchema,
};

// Helper to parse string values that might use a comma for decimals or currency symbols
const parseNumber = (value: string | undefined): number => {
  if (!value) return 0;
  const cleanStr = value.replace(/[^0-9,.]/g, '');
  const dotStr = cleanStr.replace(',', '.');
  return parseFloat(dotStr) || 0;
};

// Helper to parse platform string
const parsePlatform = (platformStr: string): TripAnalysis['platform'] => {
  if (!platformStr) return 'Desconhecido';
  const p = platformStr.toLowerCase();
  if (p.includes('uber')) return 'Uber';
  if (p.includes('99')) return '99';
  if (p.includes('indrive')) return 'inDrive';
  return 'Desconhecido';
};

const getVerdictForMetric = (value: number, thresholds: [number, number]): 'Boa' | 'Média' | 'Ruim' => {
  const [low, high] = thresholds;
  if (value < low) return 'Ruim';
  if (value >= high) return 'Boa';
  return 'Média';
};

export const analyzeTripScreenshot = async (
  imageBase64: string,
  costPerKm: number,
  config: TrafficLightConfig,
  zones: ProfitZone[] = []
): Promise<TripAnalysis> => {
  try {
    const zonesList = zones.map(z => `${z.name} (Cor: ${z.color})`).join(', ');
    const prompt = `Analise este print de oferta de viagem. Extraia EXATAMENTE os números visíveis para:
    - Distância até o passageiro (pickup)
    - Distância da viagem (trip)
    - Tempo total (minutos)
    - Valor do ganho (R$)
    - Nota do passageiro
    - Plataforma (Uber/99/inDrive)
    - Endereços de origem e destino
    
    Verifique se o endereço de DESTINO parece pertencer a alguma destas zonas monitoradas: [${zonesList}]. 
    Se sim, preencha o campo 'profitZone' com o nome e a cor exata da zona.
    
    Não faça cálculos de ganhos. Apenas extraia o que está escrito. Se algum valor não estiver visível, use 0.`;

    const imagePart = {
      inlineData: {
        data: imageBase64,
        mimeType: 'image/png',
      },
    };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [imagePart, { text: prompt }] },
      config: {
        responseMimeType: 'application/json',
        responseSchema: tripResponseSchema,
      },
    });

    const jsonString = response.text.trim();
    const rawData = JSON.parse(jsonString);

    const pickupDist = parseNumber(rawData.pickupDistance);
    const tripDist = parseNumber(rawData.tripDistance);
    const totalDist = pickupDist + tripDist;
    const timeMin = parseNumber(rawData.tripTime);
    const grossFare = parseNumber(rawData.fare);
    const passengerRating = parseNumber(rawData.passengerRating) || 5.0;
    const totalCost = totalDist * costPerKm;
    const netProfit = grossFare - totalCost;

    const farePerKm = totalDist > 0 ? grossFare / totalDist : 0;
    const hourlyEarnings = timeMin > 0 ? (grossFare / timeMin) * 60 : 0;

    const kmVerdict = getVerdictForMetric(farePerKm, config.km);
    const hourVerdict = getVerdictForMetric(hourlyEarnings, config.hour);
    const ratingVerdict = getVerdictForMetric(passengerRating, config.rating);

    let overallVerdict: 'Boa' | 'Média' | 'Ruim' = 'Média';
    if (kmVerdict === 'Ruim') {
      overallVerdict = 'Ruim';
    } else if (kmVerdict === 'Boa' || hourVerdict === 'Boa') {
      overallVerdict = 'Boa';
    } else {
      overallVerdict = 'Média';
    }

    const analysis: TripAnalysis = {
      pickupDistance: pickupDist,
      tripDistance: tripDist,
      totalDistance: totalDist,
      tripTime: timeMin,
      fare: grossFare,
      totalCost: totalCost,
      netProfit: netProfit,
      verdict: overallVerdict,
      metricsVerdicts: {
        km: kmVerdict,
        hour: hourVerdict,
        rating: ratingVerdict
      },
      reasoning: rawData.reasoning || `R$ ${farePerKm.toFixed(2)}/km`,
      passengerRating: passengerRating,
      platform: parsePlatform(rawData.platform),
      origin: rawData.origin,
      destination: rawData.destination,
      profitZone: rawData.profitZone || undefined,
    };

    return analysis;
  } catch (error) {
    console.error("Error analyzing trip:", error);
    throw error;
  }
};

export const generateAIStrategicReport = async (
  userName: string,
  tripHistory: any[],
  refuelHistory: any[]
): Promise<string> => {
  try {
    const stats = {
      totalTrips: tripHistory.length,
      grossEarnings: tripHistory.reduce((acc, t) => acc + (t.fare || 0), 0),
      totalKm: tripHistory.reduce((acc, t) => acc + (t.totalDistance || 0), 0),
      fuelCosts: (refuelHistory || []).reduce((acc, f) => acc + (f.cost || 0), 0),
    };

    const prompt = `Você é um consultor financeiro especialista para motoristas de aplicativo. 
        Analise os dados mensais do motorista ${userName || 'Parceiro'}:
        - Total de corridas: ${stats.totalTrips}
        - Faturamento Bruto: R$ ${stats.grossEarnings.toFixed(2)}
        - KM total rodado: ${stats.totalKm.toFixed(1)} km
        - Gastos com combustível: R$ ${stats.fuelCosts.toFixed(2)}

        Gere um relatório estratégico de até 150 palavras. 
        Dê um feedback positivo inicial. 
        Destaque o lucro líquido estimado (Faturamento - Combustível).
        Dê uma sugestão prática para melhorar a rentabilidade por KM (atualmente R$ ${(stats.grossEarnings / (stats.totalKm || 1)).toFixed(2)}/km).
        Mantenha um tom motivador e profissional. Use emojis.
        Retorne apenas o texto do relatório.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error generating AI report:", error);
    return "Não foi possível gerar a análise estratégica no momento. Continue registrando suas corridas!";
  }
};

export const fetchNearbyGasStations = async (latitude: number, longitude: number): Promise<GasStation[]> => {
  try {
    const prompt = `Liste os 3 postos de gasolina mais próximos da latitude ${latitude} e longitude ${longitude}. Retorne JSON.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: gasStationsResponseSchema,
      },
    });

    const jsonString = response.text.trim();
    const parsedData = JSON.parse(jsonString);

    if (!Array.isArray(parsedData)) return [];

    return parsedData.map((item: any) => ({
      name: item.name,
      brand: item.brand,
      price: parseNumber(item.price),
      distance: parseNumber(item.distance),
      highlight: item.highlight || undefined,
    }));

  } catch (error) {
    console.error("Error fetching stations:", error);
    return [];
  }
};