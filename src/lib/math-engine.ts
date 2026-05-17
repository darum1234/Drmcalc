import { create, all } from 'mathjs';

const math = create(all);

// Add custom functions if needed, or just export the engine
export const evaluateExpression = (expr: string, scope = {}) => {
  try {
    return math.evaluate(expr, scope);
  } catch (error) {
    console.error('Math evaluation error:', error);
    throw error;
  }
};

export const formatResult = (result: any): string => {
  if (result === undefined || result === null) return '';
  
  // Handle symbolic results (like from derivative)
  if (result && typeof result.toString === 'function' && result.isNode) {
    return result.toString();
  }

  if (typeof result === 'number') {
    if (isNaN(result)) return 'Error';
    if (!isFinite(result)) return 'Infinity';
    // Format large numbers or very small ones
    return math.format(result, { precision: 10 });
  }

  // Handle matrices
  if (result && (result.isMatrix || Array.isArray(result))) {
    return math.format(result);
  }

  // Handle complex numbers
  if (result && result.isComplex) {
    return math.format(result);
  }

  // Handle dimensions/units
  if (result && result.isUnit) {
    return math.format(result);
  }

  return math.format(result);
};

export default math;
