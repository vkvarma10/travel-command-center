interface WeatherForecast {
    date: string;
    temp: number;
    condition: 'Sunny' | 'Cloudy' | 'Rainy' | 'Snowy';
}

export async function getWeatherForecast(destination: string): Promise<WeatherForecast[]> {
    // Mock logic: Deterministic "random" based on destination string length
    const conditions: ('Sunny' | 'Cloudy' | 'Rainy' | 'Snowy')[] = ['Sunny', 'Cloudy', 'Rainy', 'Snowy'];

    const today = new Date();
    const forecast: WeatherForecast[] = [];

    for (let i = 0; i < 4; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);

        const index = (destination.length + i) % conditions.length;

        forecast.push({
            date: date.toISOString().split('T')[0],
            temp: 20 + (index * 2), // Mock temp
            condition: conditions[index],
        });
    }

    return forecast;
}
