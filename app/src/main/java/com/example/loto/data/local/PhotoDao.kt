package com.example.loto.data.local

import androidx.room.Dao
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import com.example.loto.data.model.Photo
import kotlinx.coroutines.flow.Flow

@Dao
interface PhotoDao {
    @Query("SELECT * FROM photos WHERE areaId = :areaId")
    fun getPhotosForArea(areaId: Long): Flow<List<Photo>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertPhoto(photo: Photo)

    @Query("UPDATE photos SET riskDescription = :riskDescription, recommendedProductIds = :recommendedProductIds WHERE id = :photoId")
    suspend fun updatePhotoAnalysis(photoId: Long, riskDescription: String, recommendedProductIds: List<String>)
}
