import React, { useState } from 'react';
import { X, Search } from 'lucide-react';
import { evaluateExpression, formatResult } from '../lib/math-engine';

interface UnitConverterProps {
  onClose: () => void;
}

const UNITS = [
  { name: 'Length', units: ['m', 'km', 'mi', 'ft', 'in', 'cm', 'mm'] },
  { name: 'Mass', units: ['kg', 'g', 'mg', 'lb', 'oz'] },
  { name: 'Volume', units: ['l', 'ml', 'm3', 'gallon', 'cup'] },
  { name: 'Temperature', units: ['degC', 'degF', 'K'] },
  { name: 'Time', units: ['s', 'min', 'h', 'day', 'week'] },
  { name: 'Speed', units: ['m/s', 'km/h', 'mph'] },
];

export const UnitConverter: React.FC<UnitConverterProps> = ({ onClose }) => {
  const [value, setValue] = useState('1');
  const [fromUnit, setFromUnit] = useState('m');
  const [toUnit, setToUnit] = useState('cm');
  const [result, setResult] = useState('');

  const convert = () => {
    try {
      const expr = `${value} ${fromUnit} to ${toUnit}`;
      const res = evaluateExpression(expr);
      setResult(formatResult(res));
    } catch (e) {
      setResult('Error');
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#111111]">
      <div className="p-4 border-b border-[#2D2D2D] flex items-center justify-between">
        <h3 className="text-lg font-medium">Unit Converter</h3>
        <button onClick={onClose} className="p-2 hover:bg-[#2D2D2D] rounded-full">
          <X size={20} />
        </button>
      </div>

      <div className="p-6 space-y-6 overflow-y-auto custom-scrollbar">
        <div className="space-y-2">
          <label className="text-[10px] uppercase text-[#9CA3AF] tracking-widest">Value</label>
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="w-full bg-[#1C1C1C] border border-[#2D2D2D] rounded-lg px-4 py-3 font-mono focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] uppercase text-[#9CA3AF] tracking-widest">From</label>
            <select 
              value={fromUnit} 
              onChange={(e) => setFromUnit(e.target.value)}
              className="w-full bg-[#1C1C1C] border border-[#2D2D2D] rounded-lg px-4 py-3 font-mono focus:outline-none focus:border-blue-500 appearance-none"
            >
              {UNITS.map(cat => (
                <optgroup label={cat.name} key={cat.name}>
                  {cat.units.map(u => <option key={u} value={u}>{u}</option>)}
                </optgroup>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase text-[#9CA3AF] tracking-widest">To</label>
            <select 
              value={toUnit} 
              onChange={(e) => setToUnit(e.target.value)}
              className="w-full bg-[#1C1C1C] border border-[#2D2D2D] rounded-lg px-4 py-3 font-mono focus:outline-none focus:border-blue-500 appearance-none"
            >
              {UNITS.map(cat => (
                <optgroup label={cat.name} key={cat.name}>
                  {cat.units.map(u => <option key={u} value={u}>{u}</option>)}
                </optgroup>
              ))}
            </select>
          </div>
        </div>

        <button 
          onClick={convert}
          className="w-full bg-blue-600 hover:bg-blue-500 py-4 rounded-xl font-bold uppercase tracking-widest transition-all"
        >
          Convert
        </button>

        {result && (
          <div className="bg-[#1C1C1C] border border-[#2D2D2D] rounded-xl p-6 text-center animate-in fade-in slide-in-from-bottom-2">
            <p className="text-[10px] uppercase text-[#9CA3AF] mb-2">Result</p>
            <p className="text-3xl font-mono text-white">{result}</p>
          </div>
        )}
      </div>
    </div>
  );
};
