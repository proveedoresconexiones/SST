package com.example.loto.data.model

import androidx.room.Entity
import androidx.room.ForeignKey
import androidx.room.PrimaryKey

@Entity(tableName = "areas",
    foreignKeys = [ForeignKey(entity = Visit::class,
        parentColumns = ["id"],
        childColumns = ["visitId"],
        onDelete = ForeignKey.CASCADE)])
data class Area(
    @PrimaryKey(autoGenerate = true)
    val id: Long = 0,
    val visitId: Long,
    val name: String
)
