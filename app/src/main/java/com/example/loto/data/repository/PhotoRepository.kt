package com.example.loto.data.repository

import com.example.loto.data.local.PhotoDao
import com.example.loto.data.model.Photo

class PhotoRepository(private val photoDao: PhotoDao) {

    fun getPhotosForArea(areaId: Long) = photoDao.getPhotosForArea(areaId)

    suspend fun insert(photo: Photo) {
        photoDao.insertPhoto(photo)
    }

    suspend fun updatePhotoAnalysis(photoId: Long, riskDescription: String, recommendedProductIds: List<String>) {
        photoDao.updatePhotoAnalysis(photoId, riskDescription, recommendedProductIds)
    }
}
