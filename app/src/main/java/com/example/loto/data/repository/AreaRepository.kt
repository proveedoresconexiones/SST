package com.example.loto.data.repository

import com.example.loto.data.local.AreaDao
import com.example.loto.data.model.Area

class AreaRepository(private val areaDao: AreaDao) {

    fun getAreasForVisit(visitId: Long) = areaDao.getAreasForVisit(visitId)

    suspend fun insert(area: Area) {
        areaDao.insertArea(area)
    }
}
