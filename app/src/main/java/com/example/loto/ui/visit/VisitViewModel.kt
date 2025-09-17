package com.example.loto.ui.visit

import android.app.Application
import android.graphics.Bitmap
import androidx.lifecycle.*
import com.example.loto.data.local.LotoDatabase
import com.example.loto.data.local.ProductDao
import com.example.loto.data.model.Area
import com.example.loto.data.model.Photo
import com.example.loto.data.model.Visit
import com.example.loto.data.repository.*
import kotlinx.coroutines.launch
import java.util.*

class VisitViewModel(application: Application) : AndroidViewModel(application) {

    private val visitRepository: VisitRepository
    private val areaRepository: AreaRepository
    private val photoRepository: PhotoRepository
    private val geminiRepository: GeminiRepository
    private val productDao: ProductDao

    private val _visits = MutableLiveData<List<Visit>>()
    val visits: LiveData<List<Visit>> = _visits

    private val _areas = MutableLiveData<List<Area>>()
    val areas: LiveData<List<Area>> = _areas

    private val _photos = MutableLiveData<List<Photo>>()
    val photos: LiveData<List<Photo>> = _photos

    init {
        val database = LotoDatabase.getDatabase(application)
        visitRepository = VisitRepository(database.visitDao())
        areaRepository = AreaRepository(database.areaDao())
        photoRepository = PhotoRepository(database.photoDao())
        geminiRepository = GeminiRepository()
        productDao = database.productDao()
    }

    fun getVisitsForClient(clientId: Long) {
        viewModelScope.launch {
            visitRepository.getVisitsForClient(clientId).asLiveData().observeForever {
                _visits.value = it
            }
        }
    }

    fun getAreasForVisit(visitId: Long) {
        viewModelScope.launch {
            areaRepository.getAreasForVisit(visitId).asLiveData().observeForever {
                _areas.value = it
            }
        }
    }

    fun getPhotosForArea(areaId: Long) {
        viewModelScope.launch {
            photoRepository.getPhotosForArea(areaId).asLiveData().observeForever {
                _photos.value = it
            }
        }
    }

    fun addVisit(clientId: Long) = viewModelScope.launch {
        visitRepository.insert(Visit(clientId = clientId, date = Date()))
    }

    fun addArea(visitId: Long, areaName: String) = viewModelScope.launch {
        areaRepository.insert(Area(visitId = visitId, name = areaName))
    }

    fun addPhoto(areaId: Long, filePath: String) = viewModelScope.launch {
        photoRepository.insert(Photo(areaId = areaId, filePath = filePath))
    }

    fun analyzePhoto(photoId: Long, image: Bitmap) = viewModelScope.launch {
        val productTypes = productDao.getAllProductTypes()
        val prompt = """
            Analyze the following image for lockout/tagout safety risks.
            Identify any equipment that requires lockout/tagout procedures, such as circuit breakers, valves, plugs, or switches.
            For each piece of equipment identified, provide its name, a brief description of the risk, and a suggested type of lockout device from the following list: $productTypes.
            Respond with a JSON object containing a list of 'risks', where each risk has 'equipment_name', 'risk_description', and 'suggested_device_type' fields.
        """.trimIndent()

        val analysisResult = geminiRepository.analyzeImage(image, prompt)

        analysisResult?.let {
            val riskDescription = it.risks.joinToString("\n") { risk ->
                "Equipment: ${risk.equipmentName}, Risk: ${risk.riskDescription}, Suggested Device: ${risk.suggestedDeviceType}"
            }
            val recommendedProductIds = it.risks.map { risk -> risk.suggestedDeviceType }
            photoRepository.updatePhotoAnalysis(photoId, riskDescription, recommendedProductIds)
        }
    }
}
