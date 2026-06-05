import { useEffect, useState } from 'react';

const SecurityScore = ({ score = 0, size = 120 }) => {
  const [animatedScore, setAnimatedScore] = useState(0);
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedScore / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedScore(score), 200);
    return () => clearTimeout(timer);
  }, [score]);

  const getColor = () => {
    if (animatedScore >= 80) return { stroke: '#10B981', text: 'text-emerald-400', label: 'Excellent' };
    if (animatedScore >= 60) return { stroke: '#3B82F6', text: 'text-blue-400', label: 'Good' };
    if (animatedScore >= 40) return { stroke: '#F59E0B', text: 'text-amber-400', label: 'Fair' };
    return { stroke: '#EF4444', text: 'text-red-400', label: 'Weak' };
  };

  const color = getColor();

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="rgba(255,255,255,0.05)"
            strokeWidth={strokeWidth}
            fill="none"
          />
          {/* Progress circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={color.stroke}
            strokeWidth={strokeWidth}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-1000 ease-out"
            style={{
              filter: `drop-shadow(0 0 6px ${color.stroke}40)`,
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-2xl font-bold ${color.text}`}>{animatedScore}%</span>
        </div>
      </div>
      <span className={`text-sm font-medium ${color.text}`}>{color.label}</span>
    </div>
  );
};

export default SecurityScore;
