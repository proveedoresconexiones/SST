package com.example.loto.ui.client

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.LiveData
import androidx.lifecycle.asLiveData
import androidx.lifecycle.viewModelScope
import com.example.loto.data.local.LotoDatabase
import com.example.loto.data.model.Client
import com.example.loto.data.repository.ClientRepository
import kotlinx.coroutines.launch

class ClientViewModel(application: Application) : AndroidViewModel(application) {

    private val repository: ClientRepository
    val allClients: LiveData<List<Client>>

    init {
        val clientDao = LotoDatabase.getDatabase(application).clientDao()
        repository = ClientRepository(clientDao)
        allClients = repository.allClients.asLiveData()
    }

    fun insert(client: Client) = viewModelScope.launch {
        repository.insert(client)
    }

    fun update(client: Client) = viewModelScope.launch {
        repository.update(client)
    }

    fun delete(clientId: Long) = viewModelScope.launch {
        repository.delete(clientId)
    }
}
