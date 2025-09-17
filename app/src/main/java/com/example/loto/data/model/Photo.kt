package com.example.loto.data.model

import androidx.room.Entity
import androidx.room.ForeignKey
import androidx.room.PrimaryKey

@Entity(tableName = "photos",
    foreignKeys = [ForeignKey(entity = Area::class,
        parentColumns = ["id"],
        childColumns = ["areaId"],
        onDelete = ForeignKey.CASCADE)])
data class Photo(
    @PrimaryKey(autoGenerate = true)
    val id: Long = 0,
    val areaId: Long,
    val filePath: String,
    val riskDescription: String? = null, // To be filled by Gemini
    val recommendedProductIds: List<String>? = null // To be filled after Gemini analysis
)
