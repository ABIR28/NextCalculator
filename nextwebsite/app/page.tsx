'use client';

import { useState, useEffect } from 'react';

type CalculatorMode = 'standard' | 'scientific' | 'programmer';

export default function Home() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);
  const [mode, setMode] = useState<CalculatorMode>('standard');
  const [history, setHistory] = useState<string[]>([]);
  const [memory, setMemory] = useState(0);
  const [angleMode, setAngleMode] = useState<'DEG' | 'RAD'>('DEG');

  const inputNumber = (num: string) => {
    if (waitingForOperand) {
      setDisplay(num);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const performOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(newValue);
      addToHistory(`${currentValue} ${getOperationSymbol(operation)} ${inputValue} = ${newValue}`);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue: number, secondValue: number, operation: string): number => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '×':
        return firstValue * secondValue;
      case '÷':
        return firstValue / secondValue;
      case '=':
        return secondValue;
      default:
        return secondValue;
    }
  };

  const getOperationSymbol = (op: string): string => {
    switch (op) {
      case '+': return '+';
      case '-': return '-';
      case '×': return '×';
      case '÷': return '÷';
      default: return op;
    }
  };

  const addToHistory = (entry: string) => {
    setHistory(prev => [entry, ...prev.slice(0, 9)]);
  };

  const handleEquals = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      addToHistory(`${previousValue} ${getOperationSymbol(operation)} ${inputValue} = ${newValue}`);
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  const handlePercent = () => {
    const value = parseFloat(display) / 100;
    setDisplay(String(value));
  };

  const handleSqrt = () => {
    const value = Math.sqrt(parseFloat(display));
    setDisplay(String(value));
    addToHistory(`√${display} = ${value}`);
  };

  const handleSquare = () => {
    const value = Math.pow(parseFloat(display), 2);
    setDisplay(String(value));
    addToHistory(`${display}² = ${value}`);
  };

  const handleSin = () => {
    const value = parseFloat(display);
    const rad = angleMode === 'DEG' ? (value * Math.PI) / 180 : value;
    const result = Math.sin(rad);
    setDisplay(String(result));
    addToHistory(`sin(${value}${angleMode === 'DEG' ? '°' : ''}) = ${result}`);
  };

  const handleCos = () => {
    const value = parseFloat(display);
    const rad = angleMode === 'DEG' ? (value * Math.PI) / 180 : value;
    const result = Math.cos(rad);
    setDisplay(String(result));
    addToHistory(`cos(${value}${angleMode === 'DEG' ? '°' : ''}) = ${result}`);
  };

  const handleTan = () => {
    const value = parseFloat(display);
    const rad = angleMode === 'DEG' ? (value * Math.PI) / 180 : value;
    const result = Math.tan(rad);
    setDisplay(String(result));
    addToHistory(`tan(${value}${angleMode === 'DEG' ? '°' : ''}) = ${result}`);
  };

  const handleLog = () => {
    const value = Math.log10(parseFloat(display));
    setDisplay(String(value));
    addToHistory(`log(${display}) = ${value}`);
  };

  const handleLn = () => {
    const value = Math.log(parseFloat(display));
    setDisplay(String(value));
    addToHistory(`ln(${display}) = ${value}`);
  };

  const handleExp = () => {
    const value = Math.exp(parseFloat(display));
    setDisplay(String(value));
    addToHistory(`e^${display} = ${value}`);
  };

  const handlePower = () => {
    const value = Math.pow(parseFloat(display), 2);
    setDisplay(String(value));
  };

  const handleMemoryClear = () => setMemory(0);
  const handleMemoryRecall = () => setDisplay(String(memory));
  const handleMemoryAdd = () => setMemory(m => m + parseFloat(display));
  const handleMemorySubtract = () => setMemory(m => m - parseFloat(display));

  const toBinary = () => {
    const value = Math.floor(parseFloat(display));
    setDisplay(value.toString(2));
    addToHistory(`${value} (dec) = ${value.toString(2)} (bin)`);
  };

  const toHex = () => {
    const value = Math.floor(parseFloat(display));
    setDisplay(value.toString(16).toUpperCase());
    addToHistory(`${value} (dec) = ${value.toString(16).toUpperCase()} (hex)`);
  };

  const toDecimal = () => {
    if (mode === 'programmer') {
      const value = parseInt(display, 16);
      setDisplay(String(value));
    }
  };

  const handleDelete = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  const Button = ({ onClick, className, children, ...props }: any) => (
    <button
      onClick={onClick}
      className={`flex items-center justify-center rounded-xl font-medium transition-all duration-150 active:scale-95 ${className}`}
      {...props}
    >
      {children}
    </button>
  );

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-zinc-50 via-blue-50 to-purple-50 font-sans dark:from-black dark:via-zinc-900 dark:to-black">
      <main className="w-full max-w-4xl px-4 py-8 sm:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-3xl font-bold text-black dark:text-white">Calculator</h1>
          <div className="flex gap-2">
            {(['standard', 'scientific', 'programmer'] as CalculatorMode[]).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`rounded-lg px-4 py-2 text-sm font-medium capitalize transition-colors ${
                  mode === m
                    ? 'bg-blue-600 text-white'
                    : 'bg-white/50 text-zinc-700 hover:bg-white/80 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className={`${mode === 'programmer' ? 'lg:col-span-2' : 'lg:col-span-2'}`}>
            <div className="rounded-2xl bg-white/80 p-6 shadow-2xl backdrop-blur-sm dark:bg-zinc-900/80">
              <div className="mb-4 rounded-xl bg-zinc-100 p-6 dark:bg-zinc-800">
                <div className="mb-2 min-h-[2rem] text-right text-sm text-zinc-500 dark:text-zinc-400">
                  {previousValue !== null && operation ? `${previousValue} ${getOperationSymbol(operation)}` : ''}
                </div>
                <div className="min-h-[4rem] break-all text-right text-4xl font-bold text-black dark:text-white sm:text-5xl">
                  {display}
                </div>
              </div>

              {mode === 'scientific' && (
                <div className="mb-4 flex items-center justify-between">
                  <button
                    onClick={() => setAngleMode(angleMode === 'DEG' ? 'RAD' : 'DEG')}
                    className="rounded-lg bg-zinc-200 px-3 py-1 text-sm font-medium dark:bg-zinc-700"
                  >
                    {angleMode}
                  </button>
                  <div className="text-xs text-zinc-500">Memory: {memory.toFixed(2)}</div>
                </div>
              )}

              <div className="grid grid-cols-4 gap-3">
                {(mode === 'scientific' || mode === 'programmer') && mode === 'scientific' && (
                  <>
                    <Button onClick={handleSin} className="bg-purple-500 text-white hover:bg-purple-600">sin</Button>
                    <Button onClick={handleCos} className="bg-purple-500 text-white hover:bg-purple-600">cos</Button>
                    <Button onClick={handleTan} className="bg-purple-500 text-white hover:bg-purple-600">tan</Button>
                    <Button onClick={handleLog} className="bg-purple-500 text-white hover:bg-purple-600">log</Button>
                    <Button onClick={handleLn} className="bg-purple-500 text-white hover:bg-purple-600">ln</Button>
                    <Button onClick={handleExp} className="bg-purple-500 text-white hover:bg-purple-600">e^x</Button>
                    <Button onClick={handleSqrt} className="bg-blue-500 text-white hover:bg-blue-600">√</Button>
                    <Button onClick={handleSquare} className="bg-blue-500 text-white hover:bg-blue-600">x²</Button>
                    <Button onClick={handleMemoryClear} className="bg-orange-500 text-white hover:bg-orange-600">MC</Button>
                    <Button onClick={handleMemoryRecall} className="bg-orange-500 text-white hover:bg-orange-600">MR</Button>
                    <Button onClick={handleMemoryAdd} className="bg-orange-500 text-white hover:bg-orange-600">M+</Button>
                    <Button onClick={handleMemorySubtract} className="bg-orange-500 text-white hover:bg-orange-600">M-</Button>
                  </>
                )}

                {mode === 'programmer' && (
                  <>
                    <Button onClick={toBinary} className="bg-indigo-500 text-white hover:bg-indigo-600">BIN</Button>
                    <Button onClick={toHex} className="bg-indigo-500 text-white hover:bg-indigo-600">HEX</Button>
                    <Button onClick={toDecimal} className="bg-indigo-500 text-white hover:bg-indigo-600">DEC</Button>
                    <Button onClick={clear} className="bg-red-500 text-white hover:bg-red-600">C</Button>
                  </>
                )}

                {mode === 'standard' && (
                  <>
                    <Button onClick={clear} className="bg-red-500 text-white hover:bg-red-600">C</Button>
                    <Button onClick={handleDelete} className="bg-red-400 text-white hover:bg-red-500">⌫</Button>
                    <Button onClick={handlePercent} className="bg-blue-500 text-white hover:bg-blue-600">%</Button>
                    <Button onClick={() => performOperation('÷')} className="bg-orange-500 text-white hover:bg-orange-600">÷</Button>
                  </>
                )}

                {mode === 'scientific' && (
                  <>
                    <Button onClick={clear} className="bg-red-500 text-white hover:bg-red-600">C</Button>
                    <Button onClick={handleDelete} className="bg-red-400 text-white hover:bg-red-500">⌫</Button>
                    <Button onClick={handlePercent} className="bg-blue-500 text-white hover:bg-blue-600">%</Button>
                    <Button onClick={() => performOperation('÷')} className="bg-orange-500 text-white hover:bg-orange-600">÷</Button>
                  </>
                )}

                {[7, 8, 9].map((num) => (
                  <Button
                    key={num}
                    onClick={() => inputNumber(String(num))}
                    className="bg-zinc-200 text-black hover:bg-zinc-300 dark:bg-zinc-700 dark:text-white dark:hover:bg-zinc-600"
                  >
                    {num}
                  </Button>
                ))}

                {mode !== 'programmer' && (
                  <Button onClick={() => performOperation('×')} className="bg-orange-500 text-white hover:bg-orange-600">×</Button>
                )}

                {[4, 5, 6].map((num) => (
                  <Button
                    key={num}
                    onClick={() => inputNumber(String(num))}
                    className="bg-zinc-200 text-black hover:bg-zinc-300 dark:bg-zinc-700 dark:text-white dark:hover:bg-zinc-600"
                  >
                    {num}
                  </Button>
                ))}

                {mode !== 'programmer' && (
                  <Button onClick={() => performOperation('-')} className="bg-orange-500 text-white hover:bg-orange-600">-</Button>
                )}

                {[1, 2, 3].map((num) => (
                  <Button
                    key={num}
                    onClick={() => inputNumber(String(num))}
                    className="bg-zinc-200 text-black hover:bg-zinc-300 dark:bg-zinc-700 dark:text-white dark:hover:bg-zinc-600"
                  >
                    {num}
                  </Button>
                ))}

                {mode !== 'programmer' && (
                  <Button onClick={() => performOperation('+')} className="bg-orange-500 text-white hover:bg-orange-600">+</Button>
                )}

                <Button
                  onClick={() => inputNumber('0')}
                  className="col-span-2 bg-zinc-200 text-black hover:bg-zinc-300 dark:bg-zinc-700 dark:text-white dark:hover:bg-zinc-600"
                >
                  0
                </Button>

                {mode !== 'programmer' && (
                  <>
                    <Button
                      onClick={inputDecimal}
                      className="bg-zinc-200 text-black hover:bg-zinc-300 dark:bg-zinc-700 dark:text-white dark:hover:bg-zinc-600"
                    >
                      .
                    </Button>
                    <Button onClick={handleEquals} className="bg-green-500 text-white hover:bg-green-600">=</Button>
                  </>
                )}

                {mode === 'programmer' && (
                  <>
                    <Button
                      onClick={() => inputNumber('A')}
                      className="bg-zinc-200 text-black hover:bg-zinc-300 dark:bg-zinc-700 dark:text-white dark:hover:bg-zinc-600"
                    >
                      A
                    </Button>
                    <Button
                      onClick={() => inputNumber('B')}
                      className="bg-zinc-200 text-black hover:bg-zinc-300 dark:bg-zinc-700 dark:text-white dark:hover:bg-zinc-600"
                    >
                      B
                    </Button>
                    <Button
                      onClick={() => inputNumber('C')}
                      className="bg-zinc-200 text-black hover:bg-zinc-300 dark:bg-zinc-700 dark:text-white dark:hover:bg-zinc-600"
                    >
                      C
                    </Button>
                    <Button
                      onClick={() => inputNumber('D')}
                      className="bg-zinc-200 text-black hover:bg-zinc-300 dark:bg-zinc-700 dark:text-white dark:hover:bg-zinc-600"
                    >
                      D
                    </Button>
                    <Button
                      onClick={() => inputNumber('E')}
                      className="bg-zinc-200 text-black hover:bg-zinc-300 dark:bg-zinc-700 dark:text-white dark:hover:bg-zinc-600"
                    >
                      E
                    </Button>
                    <Button
                      onClick={() => inputNumber('F')}
                      className="bg-zinc-200 text-black hover:bg-zinc-300 dark:bg-zinc-700 dark:text-white dark:hover:bg-zinc-600"
                    >
                      F
                    </Button>
                    <Button onClick={() => performOperation('+')} className="bg-orange-500 text-white hover:bg-orange-600">+</Button>
                    <Button onClick={() => performOperation('-')} className="bg-orange-500 text-white hover:bg-orange-600">-</Button>
                    <Button onClick={() => performOperation('×')} className="bg-orange-500 text-white hover:bg-orange-600">×</Button>
                    <Button onClick={() => performOperation('÷')} className="bg-orange-500 text-white hover:bg-orange-600">÷</Button>
                    <Button onClick={handleEquals} className="col-span-2 bg-green-500 text-white hover:bg-green-600">=</Button>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="rounded-2xl bg-white/80 p-6 shadow-2xl backdrop-blur-sm dark:bg-zinc-900/80">
              <h2 className="mb-4 text-xl font-bold text-black dark:text-white">History</h2>
              <div className="space-y-2 max-h-[600px] overflow-y-auto">
                {history.length === 0 ? (
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">No calculations yet</p>
                ) : (
                  history.map((entry, index) => (
                    <div
                      key={index}
                      className="rounded-lg bg-zinc-100 p-3 text-sm dark:bg-zinc-800"
                      onClick={() => {
                        const result = entry.split('=').pop()?.trim();
                        if (result) setDisplay(result);
                      }}
                    >
                      <div className="cursor-pointer text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white">
                        {entry}
                      </div>
                    </div>
                  ))
                )}
              </div>
              {history.length > 0 && (
                <button
                  onClick={() => setHistory([])}
                  className="mt-4 w-full rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600"
                >
                  Clear History
                </button>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
