package com.example.loto.data.model

import android.os.Parcelable
import androidx.room.Entity
import androidx.room.PrimaryKey
import kotlinx.parcelize.Parcelize

@Parcelize
@Entity(tableName = "clients")
data class Client(
    @PrimaryKey(autoGenerate = true)
    val id: Long = 0,
    val nit: String,
    val name: String,
    val contactName: String,
    val phone: String,
    val address: String,
    val companyType: String
) : Parcelable
