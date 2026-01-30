import React from 'react';
import { Cloud, Sun, CloudRain, Wind, Droplets, Thermometer } from 'lucide-react';

const WeatherIcon = ({ condition, size = 64 }) => {
    switch (condition.toLowerCase()) {
        case 'clear': return <Sun className="text-yellow-400" size={size} />;
        case 'clouds': return <Cloud className="text-slate-300" size={size} />;
        case 'rain': return <CloudRain className="text-blue-400" size={size} />;
        default: return <Cloud className="text-slate-400" size={size} />;
    }
};

export default function WeatherCard({ data }) {
    if (!data) return null;

    return (
        <div className="glass glass-card p-8 mb-6 animate-fade-in delay-100">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="text-center md:text-left">
                    <h2 className="text-4xl font-bold text-white text-outfit mb-2">{data.city}</h2>
                    <p className="text-slate-400 text-lg font-medium tracking-wide flex items-center justify-center md:justify-start gap-2">
                        Tomorrow, {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </p>
                </div>

                <div className="flex flex-col items-center">
                    <WeatherIcon condition={data.condition} size={84} />
                    <p className="text-slate-300 font-semibold mt-2 capitalize text-lg tracking-wider">{data.condition}</p>
                </div>

                <div className="text-center md:text-right">
                    <div className="flex items-center justify-center md:justify-end">
                        <span className="text-8xl font-black text-white text-outfit gradient-text leading-tight">{Math.round(data.temp)}°</span>
                    </div>
                    <p className="text-slate-400 font-medium">Feels like {Math.round(data.feelsLike)}°</p>
                </div>
            </div>
        </div>
    );
}
