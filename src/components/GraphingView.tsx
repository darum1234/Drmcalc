import React, { useState } from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { evaluateExpression } from '../lib/math-engine';
import { X, Search } from 'lucide-react';

interface GraphingViewProps {
  onClose: () => void;
  initialEquation?: string;
}

export const GraphingView: React.FC<GraphingViewProps> = ({ onClose, initialEquation = 'x^2' }) => {
  const [equation, setEquation] = useState(initialEquation);
  const [data, setData] = useState<{ x: number; y: number }[]>([]);
  const [error, setError] = useState<string | null>(null);

  const plot = React.useCallback(() => {
    try {
      const points = [];
      const range = 10;
      const step = 0.5;
      
      for (let x = -range; x <= range; x += step) {
        const val = evaluateExpression(equation, { x });
        if (typeof val === 'number' && isFinite(val)) {
          points.push({ x: Number(x.toFixed(2)), y: Number(val.toFixed(2)) });
        }
      }
      setData(points);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Invalid equation for graphing');
    }
  }, [equation]);

  React.useEffect(() => {
    plot();
  }, [plot]);

  return (
    <div className="flex flex-col h-full bg-[#111111]">
      <div className="p-4 border-b border-[#2D2D2D] flex items-center justify-between">
        <h3 className="text-lg font-medium">Graphing</h3>
        <button onClick={onClose} className="p-2 hover:bg-[#2D2D2D] rounded-full">
          <X size={20} />
        </button>
      </div>

      <div className="p-4 space-y-4">
        <div className="relative">
          <input
            type="text"
            value={equation}
            onChange={(e) => setEquation(e.target.value)}
            className="w-full bg-[#1C1C1C] border border-[#2D2D2D] rounded-lg px-4 py-3 font-mono focus:outline-none focus:border-blue-500"
            placeholder="y = f(x)"
          />
          <span className="absolute left-0 top-0 translate-y-3 px-4 text-blue-400 font-bold">y = </span>
          <style>{`input { padding-left: 3.5rem !important; }`}</style>
        </div>

        {error && <p className="text-red-400 text-sm">{error}</p>}
      </div>

      <div className="flex-1 min-h-[300px] p-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2D2D2D" />
            <XAxis dataKey="x" stroke="#9CA3AF" fontSize={12} />
            <YAxis stroke="#9CA3AF" fontSize={12} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1C1C1C', border: '1px solid #2D2D2D' }}
              itemStyle={{ color: '#F9FAFB' }}
            />
            <Line 
              type="monotone" 
              dataKey="y" 
              stroke="#3B82F6" 
              strokeWidth={2} 
              dot={false}
              animationDuration={500}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="p-4 text-xs text-[#9CA3AF] italic">
        Use "x" as the variable. Example: x^2, sin(x), exp(x/2)
      </div>
    </div>
  );
};
