import { getWeatherForecast } from './weatherService';

export async function generatePackingList(
    destination: string,
    startDate: Date,
    endDate: Date,
    tripType: string
): Promise<string[]> {
    const weather = await getWeatherForecast(destination);
    const duration = Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24));

    const items = new Set<string>();

    // Essentials
    items.add('Passport / ID');
    items.add('Wallet & Cash');
    items.add('Phone & Charger');
    items.add('Toiletries Kit');
    items.add('Underwear & Socks');

    // Weather based
    const conditions = weather.map(w => w.condition);
    if (conditions.includes('Rainy')) {
        items.add('Umbrella / Raincoat');
        items.add('Waterproof Shoes');
    }
    if (conditions.includes('Sunny')) {
        items.add('Sunglasses');
        items.add('Sunscreen');
        items.add('Hat');
    }
    if (conditions.includes('Snowy')) {
        items.add('Heavy Jacket');
        items.add('Gloves & Scarf');
        items.add('Thermal Wear');
    }

    // Trip Type based
    if (tripType === 'business') {
        items.add('Laptop');
        items.add('Formal Wear');
    } else if (tripType === 'family') {
        items.add('First Aid Kit');
        items.add('Snacks');
    } else if (tripType === 'adventure') {
        items.add('Hiking Boots');
        items.add('Backpack');
    }

    // Duration based
    items.add(`${duration + 1} days of clothes`);

    return Array.from(items);
}
