package com.example.loto.data.model

import androidx.room.Entity
import androidx.room.PrimaryKey

@Entity(tableName = "products")
data class Product(
    @PrimaryKey
    val id: String,
    val sku: String?,
    val title: String,
    val type: String,
    val vendor: String,
    val summary: String,
    val imageUrl: String,
    val price: Double
)
