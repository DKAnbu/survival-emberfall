// daynight.mjs - Day/night cycle with weather

export class DayNight {
    constructor(seed = 1) {
        this.cycleDuration = 60000; // 60 seconds per full cycle
        this.time = 0; // 0 to cycleDuration
        this.dayDuration = 30000; // 30 seconds day
        this.nightDuration = 30000; // 30 seconds night
        this.isDay = true;
        this.weather = 'clear';
        this.weatherTimer = 0;
        this.seed = seed;
    }

    update(deltaTime) {
        this.time += deltaTime;
        if (this.time >= this.cycleDuration) {
            this.time = 0;
        }

        // Check if day or night
        this.isDay = this.time < this.dayDuration;

        // Update weather
        this.weatherTimer += deltaTime;
        if (this.weatherTimer > 30000) {
            const weathers = ['clear', 'rain', 'fog'];
            this.weather = weathers[Math.floor(Math.random() * weathers.length)];
            this.weatherTimer = 0;
        }
    }

    getDayNightIndicator() {
        return this.isDay ? '☀️ Day' : '🌙 Night';
    }

    getBrightness() {
        if (this.isDay) {
            return 1.0;
        } else {
            return 0.3;
        }
    }

    isNight() {
        return !this.isDay;
    }

    getWeather() {
        return this.weather;
    }
}
