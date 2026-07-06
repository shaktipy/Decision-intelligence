"use client";

import React, { useState, useEffect } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

const data = [
  { time: '00:00', traffic: 120, energy: 400 },
  { time: '04:00', traffic: 80, energy: 300 },
  { time: '08:00', traffic: 450, energy: 600 },
  { time: '12:00', traffic: 380, energy: 750 },
  { time: '16:00', traffic: 500, energy: 800 },
  { time: '20:00', traffic: 200, energy: 550 },
  { time: '23:59', traffic: 150, energy: 450 },
];

export default function DashboardChart() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div style={{ height: 300 }}></div>;

  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <AreaChart
          data={data}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorTraffic" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#818CF8" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#818CF8" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorEnergy" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#34D399" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#34D399" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
          <XAxis 
            dataKey="time" 
            stroke="#94A3B8" 
            tick={{ fill: '#94A3B8', fontSize: 12 }} 
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            stroke="#94A3B8" 
            tick={{ fill: '#94A3B8', fontSize: 12 }} 
            tickLine={false}
            axisLine={false}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'rgba(11, 14, 20, 0.9)', 
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '8px',
              color: '#fff'
            }}
            itemStyle={{ color: '#fff' }}
          />
          <Area type="monotone" dataKey="traffic" stroke="#818CF8" strokeWidth={3} fillOpacity={1} fill="url(#colorTraffic)" />
          <Area type="monotone" dataKey="energy" stroke="#34D399" strokeWidth={3} fillOpacity={1} fill="url(#colorEnergy)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
