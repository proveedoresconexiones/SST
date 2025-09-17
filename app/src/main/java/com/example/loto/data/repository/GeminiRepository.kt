package com.example.loto.data.repository

import android.graphics.Bitmap
import android.util.Log
import com.google.ai.client.generativeai.GenerativeModel
import com.google.ai.client.generativeai.type.content
import com.google.gson.Gson
import com.google.gson.annotations.SerializedName

class GeminiRepository {

    private val generativeModel = GenerativeModel(
        modelName = "gemini-pro-vision",
        apiKey = "YOUR_API_KEY" // TODO: Store this securely
    )

    suspend fun analyzeImage(image: Bitmap, prompt: String): RiskAnalysisResponse? {
        try {
            val inputContent = content {
                image(image)
                text(prompt)
            }

            val response = generativeModel.generateContent(inputContent)
            return Gson().fromJson(response.text, RiskAnalysisResponse::class.java)
        } catch (e: Exception) {
            Log.e("GeminiRepository", "Error analyzing image", e)
            return null
        }
    }
}

data class RiskAnalysisResponse(
    val risks: List<Risk>
)

data class Risk(
    @SerializedName("equipment_name")
    val equipmentName: String,
    @SerializedName("risk_description")
    val riskDescription: String,
    @SerializedName("suggested_device_type")
    val suggestedDeviceType: String
)
