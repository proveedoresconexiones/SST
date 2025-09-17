package com.example.loto.data.repository

import com.example.loto.data.local.ClientDao
import com.example.loto.data.model.Client

class ClientRepository(private val clientDao: ClientDao) {

    val allClients = clientDao.getAllClients()

    suspend fun insert(client: Client) {
        clientDao.insertClient(client)
    }

    suspend fun update(client: Client) {
        clientDao.updateClient(client)
    }

    suspend fun delete(clientId: Long) {
        clientDao.deleteClient(clientId)
    }
}
