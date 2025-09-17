package com.example.loto.data.remote

import com.example.loto.data.remote.dto.Feed
import retrofit2.http.GET

interface YaleApiService {
    @GET("collections/bloqueo-y-etiquetado.atom")
    suspend fun getProducts(): Feed
}
