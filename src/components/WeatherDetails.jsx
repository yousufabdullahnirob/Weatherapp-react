import React from 'react';
import { Wind, Droplets, Gauge, Eye } from 'lucide-react';

const DetailItem = ({ icon: Icon, label, value, unit, delay }) => (
    <div className={`glass glass-card p-6 flex flex-col items-center text-center animate-fade-in ${delay}`}>
        <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-4">
            <Icon className="text-blue-400" size={24} />
        </div>
        <span className="text-slate-400 text-sm font-medium mb-1">{label}</span>
        <span className="text-white text-2xl font-bold text-outfit">
            {value}<span className="text-sm font-medium text-slate-500 ml-1">{unit}</span>
        </span>
    </div>
);

export default function WeatherDetails({ data }) {
    if (!data) return null;

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <DetailItem
                icon={Wind}
                label="Wind Speed"
                value={data.windSpeed}
                unit="km/h"
                delay="delay-100"
            />
            <DetailItem
                icon={Droplets}
                label="Humidity"
                value={data.humidity}
                unit="%"
                delay="delay-200"
            />
            <DetailItem
                icon={Gauge}
                label="Pressure"
                value={data.pressure}
                unit="hPa"
                delay="delay-300"
            />
            <DetailItem
                icon={Eye}
                label="Visibility"
                value={data.visibility}
                unit="km"
                delay="delay-300"
            />
        </div>
    );
}
