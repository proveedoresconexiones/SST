package com.example.loto.data.repository

import com.example.loto.data.local.VisitDao
import com.example.loto.data.model.Visit

class VisitRepository(private val visitDao: VisitDao) {

    fun getVisitsForClient(clientId: Long) = visitDao.getVisitsForClient(clientId)

    suspend fun insert(visit: Visit) {
        visitDao.insertVisit(visit)
    }
}
