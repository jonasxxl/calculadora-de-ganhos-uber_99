import { collection, addDoc, query, where, getDocs, Timestamp, orderBy, limit, updateDoc, doc } from "firebase/firestore";
import { db } from "./firebase";

export interface FuelPriceUpdate {
    stationId: string;
    stationName: string;
    fuelType: string;
    price: number;
    userName: string;
    timestamp: any;
    coords: {
        lat: number;
        lng: number;
    };
    rating?: number;
    placeId?: string;
    confirmedCount?: number;
}

export const fuelService = {
    // Update price for a station
    async updatePrice(update: Omit<FuelPriceUpdate, 'timestamp'>) {
        try {
            const docRef = await addDoc(collection(db, "postos_combustivel"), {
                ...update,
                timestamp: Timestamp.now()
            });
            return docRef.id;
        } catch (e) {
            console.error("Error adding document: ", e);
            return null;
        }
    },

    // Get latest prices for a specific station and fuel type
    async getLatestPrice(stationName: string, fuelType: string) {
        try {
            const q = query(
                collection(db, "postos_combustivel"),
                where("stationName", "==", stationName),
                where("fuelType", "==", fuelType),
                orderBy("timestamp", "desc"),
                limit(1)
            );
            const querySnapshot = await getDocs(q);
            if (!querySnapshot.empty) {
                return querySnapshot.docs[0].data() as FuelPriceUpdate;
            }
            return null;
        } catch (e) {
            console.error("Error getting documents: ", e);
            return null;
        }
    },

    // Get all recent updates to show on map
    async getRecentUpdates() {
        try {
            const q = query(
                collection(db, "postos_combustivel"),
                orderBy("timestamp", "desc"),
                limit(50)
            );
            const querySnapshot = await getDocs(q);
            return querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as (FuelPriceUpdate & { id: string })[];
        } catch (e) {
            console.error("Error getting recent updates: ", e);
            return [];
        }
    }
};
