import { useRef, useState } from 'react';

const OtpInput = ({ length = 6, onComplete, disabled = false }) => {
  const [values, setValues] = useState(Array(length).fill(''));
  const inputsRef = useRef([]);

  const handleChange = (index, value) => {
    if (isNaN(value)) return;

    const newValues = [...values];
    newValues[index] = value;
    setValues(newValues);

    // Auto-focus next
    if (value !== '' && index < length - 1) {
      inputsRef.current[index + 1].focus();
    }

    // Check if complete
    const code = newValues.join('');
    if (code.length === length && !newValues.includes('')) {
      onComplete?.(code);
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !values[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
    if (pasted.length === 0) return;

    const newValues = [...values];
    for (let i = 0; i < pasted.length; i++) {
      newValues[i] = pasted[i];
    }
    setValues(newValues);

    // Focus the next empty or last input
    const nextEmpty = newValues.findIndex(v => v === '');
    if (nextEmpty !== -1) {
      inputsRef.current[nextEmpty].focus();
    } else {
      inputsRef.current[length - 1].focus();
      onComplete?.(newValues.join(''));
    }
  };

  const reset = () => {
    setValues(Array(length).fill(''));
    inputsRef.current[0]?.focus();
  };

  return (
    <div className="flex gap-3 justify-center">
      {values.map((digit, index) => (
        <input
          key={index}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit}
          disabled={disabled}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={handlePaste}
          ref={(el) => (inputsRef.current[index] = el)}
          className="w-12 h-14 text-center text-xl font-bold bg-surface-800/50 border border-white/10
                   rounded-xl text-white outline-none transition-all duration-200
                   focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:scale-105
                   disabled:opacity-50 disabled:cursor-not-allowed"
        />
      ))}
    </div>
  );
};

export default OtpInput;
