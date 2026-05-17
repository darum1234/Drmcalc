// CalculatorLogic.kt

package com.drmcalc.core

import java.util.UUID

data class HistoryItem(
    val id: String = UUID.randomUUID().toString(),
    val expression: String,
    val result: String,
    val timestamp: Long = System.currentTimeMillis()
)

class CalculatorLogic(private val onStateChanged: () -> Unit) {
    var expression: String = ""
        private set
    var result: String = ""
        private set
    var error: String? = null
        private set
    var history: MutableList<HistoryItem> = mutableListOf()
        private set

    fun addToExpression(value: String) {
        expression += value
        error = null
        onStateChanged()
    }

    fun clearAll() {
        expression = ""
        result = ""
        error = null
        onStateChanged()
    }

    fun backspace() {
        if (expression.isNotEmpty()) {
            expression = expression.substring(0, expression.length - 1)
            error = null
            onStateChanged()
        }
    }

    fun calculate() {
        if (expression.isBlank()) return

        try {
            // Note: In a real Kotlin application, you would use a math evaluation 
            // library such as exp4j (net.objecthunter:exp4j) or EvalEx.
            val evalResult = evaluateMath(expression)
            val formatted = formatResult(evalResult)

            result = formatted
            error = null

            val newItem = HistoryItem(
                expression = expression,
                result = formatted
            )
            
            history.add(0, newItem)
            if (history.size > 50) history.removeAt(history.size - 1)
            
        } catch (e: Exception) {
            error = "Error"
        }
        onStateChanged()
    }

    fun recallHistory(item: HistoryItem) {
        expression = item.expression
        result = item.result
        error = null
        onStateChanged()
    }

    private fun evaluateMath(expr: String): Double {
        // NOTE: Please integrate 'net.objecthunter:exp4j' for evaluating strings safely.
        // Example with exp4j:
        // val e = ExpressionBuilder(expr).build()
        // return e.evaluate()
        
        throw NotImplementedError("Integrate a math eval library like exp4j for string evaluation")
    }

    private fun formatResult(value: Double): String {
        if (value.isNaN()) return "Error"
        if (value.isInfinite()) return "Infinity"
        
        val formatted = String.format("%.10f", value).trimEnd('0').trimEnd('.')
        return formatted
    }
}
