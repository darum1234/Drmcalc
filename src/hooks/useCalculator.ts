import { useState, useCallback, useEffect } from 'react';
import math, { evaluateExpression, formatResult } from '../lib/math-engine';

export interface HistoryItem {
  id: string;
  expression: string;
  result: string;
  timestamp: number;
}

export function useCalculator() {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('calc-history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error('Failed to parse history', e);
      }
    }
  }, []);

  // Save history to localStorage
  useEffect(() => {
    localStorage.setItem('calc-history', JSON.stringify(history));
  }, [history]);

  const addToExpression = useCallback((val: string) => {
    setExpression((prev) => prev + val);
    setError(null);
  }, []);

  const clearAll = useCallback(() => {
    setExpression('');
    setResult('');
    setError(null);
  }, []);

  const backspace = useCallback(() => {
    setExpression((prev) => prev.slice(0, -1));
    setError(null);
  }, []);

  const calculate = useCallback(() => {
    if (!expression.trim()) return;

    try {
      const evalResult = evaluateExpression(expression);
      const formatted = formatResult(evalResult);
      
      setResult(formatted);
      setError(null);

      // Add to history
      const newItem: HistoryItem = {
        id: crypto.randomUUID(),
        expression,
        result: formatted,
        timestamp: Date.now(),
      };
      setHistory((prev) => [newItem, ...prev].slice(0, 50));
    } catch (err: any) {
      setError(err.message || 'Error');
    }
  }, [expression]);

  const recallHistory = useCallback((item: HistoryItem) => {
    setExpression(item.expression);
    setResult(item.result);
    setError(null);
  }, []);

  return {
    expression,
    setExpression,
    result,
    history,
    error,
    addToExpression,
    clearAll,
    backspace,
    calculate,
    recallHistory,
  };
}
