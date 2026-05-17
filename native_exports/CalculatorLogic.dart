// CalculatorLogic.dart

import 'dart:math';

class HistoryItem {
  final String id;
  final String expression;
  final String result;
  final int timestamp;

  HistoryItem({
    required this.id,
    required this.expression,
    required this.result,
    required this.timestamp,
  });

  Map<String, dynamic> toJson() => {
        'id': id,
        'expression': expression,
        'result': result,
        'timestamp': timestamp,
      };

  factory HistoryItem.fromJson(Map<String, dynamic> json) => HistoryItem(
        id: json['id'],
        expression: json['expression'],
        result: json['result'],
        timestamp: json['timestamp'],
      );
}

class CalculatorLogic {
  String expression = '';
  String result = '';
  String? error;
  List<HistoryItem> history = [];

  // Used for a simple callback when state changes
  final Function() onStateChanged;

  CalculatorLogic(this.onStateChanged);

  void addToExpression(String val) {
    expression += val;
    error = null;
    onStateChanged();
  }

  void clearAll() {
    expression = '';
    result = '';
    error = null;
    onStateChanged();
  }

  void backspace() {
    if (expression.isNotEmpty) {
      expression = expression.substring(0, expression.length - 1);
      error = null;
      onStateChanged();
    }
  }

  void calculate() {
    if (expression.trim().isEmpty) return;

    try {
      // Dart requires an external library (like math_expressions) for complex eval.
      // Here is a simplified placeholder eval for demonstration:
      final evalResult = _evaluateMath(expression);
      final formatted = _formatResult(evalResult);

      result = formatted;
      error = null;

      final newItem = HistoryItem(
        id: DateTime.now().millisecondsSinceEpoch.toString(),
        expression: expression,
        result: formatted,
        timestamp: DateTime.now().millisecondsSinceEpoch,
      );

      history.insert(0, newItem);
      if (history.length > 50) history.removeLast();

    } catch (e) {
      error = "Error";
    }
    
    onStateChanged();
  }

  void recallHistory(HistoryItem item) {
    expression = item.expression;
    result = item.result;
    error = null;
    onStateChanged();
  }

  double _evaluateMath(String expr) {
    // NOTE: For full scientific calculations in Dart, we highly recommend 
    // importing the package: 'math_expressions'
    // Example:
    // final p = Parser();
    // final exp = p.parse(expr);
    // final ContextModel cm = ContextModel();
    // return exp.evaluate(EvaluationType.REAL, cm);
    
    throw UnimplementedError("Please integrate package:math_expressions for robust eval");
  }

  String _formatResult(double val) {
    if (val.isNaN) return 'Error';
    if (val.isInfinite) return 'Infinity';
    
    // Format to remove trailing zeros
    String s = val.toStringAsFixed(10);
    s = s.replaceAll(RegExp(r'0*$'), '');
    s = s.replaceAll(RegExp(r'\.$'), '');
    return s;
  }
}
