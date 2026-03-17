export interface Ticket {
    id: string;
    type: 'flight' | 'train' | 'bus';
    carrier: string;
    departureTime: string;
    arrivalTime: string;
    price: number;
    duration: string;
}

export async function searchTickets(
    origin: string,
    destination: string,
    date: string,
    mode: 'flight' | 'train' | 'bus'
): Promise<Ticket[]> {
    // Mock data generation
    const carriers = {
        flight: ['SkyAir', 'GoJet', 'CloudNine'],
        train: ['RailConnect', 'SpeedTrack', 'CityLink'],
        bus: ['RoadRunner', 'EcoBus', 'NightRider'],
    };

    const tickets: Ticket[] = [];
    const count = 5; // Generate 5 mock tickets

    for (let i = 0; i < count; i++) {
        const carrier = carriers[mode][Math.floor(Math.random() * carriers[mode].length)];
        // Prices in INR
        const priceBase = mode === 'flight' ? 3500 : mode === 'train' ? 800 : 300;
        const price = priceBase + Math.floor(Math.random() * 2000);

        // Random times
        const depHour = 6 + Math.floor(Math.random() * 14);
        const durationHours = mode === 'flight' ? 2 : mode === 'train' ? 5 : 8;

        tickets.push({
            id: `${mode}-${i}-${Date.now()}`,
            type: mode,
            carrier,
            departureTime: `${depHour}:00`,
            arrivalTime: `${depHour + durationHours}:30`,
            price,
            duration: `${durationHours}h 30m`,
        });
    }

    return tickets;
}
