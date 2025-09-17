package com.example.loto.data.model

import java.util.Date

data class Quote(
    val client: Client,
    val items: List<QuoteItem>,
    val date: Date = Date()
)

data class QuoteItem(
    val sku: String?,
    val description: String,
    val quantity: Int,
    val price: Double
) {
    fun getSubtotal(): Double = quantity * price
}
