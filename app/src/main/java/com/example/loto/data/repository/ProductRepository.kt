package com.example.loto.data.repository

import com.example.loto.data.local.ProductDao
import com.example.loto.data.model.Product
import android.util.Log
import com.example.loto.data.remote.YaleApiService
import org.jsoup.Jsoup

class ProductRepository(
    private val productDao: ProductDao
) {

    val products = productDao.getAllProducts()

    suspend fun refreshProducts(yaleApiService: YaleApiService) {
        try {
            val feed = yaleApiService.getProducts()
            val products = feed.entries.map { entry ->
                val imageUrl = parseImageUrlFromSummary(entry.summary)
                Product(
                    id = entry.id,
                    sku = entry.variant.sku,
                    title = entry.title,
                    type = entry.type,
                    vendor = entry.vendor,
                    summary = Jsoup.parse(entry.summary).text(), // Clean html tags
                    imageUrl = imageUrl,
                    price = entry.variant.price
                )
            }
            productDao.insertAll(products)
        } catch (e: Exception) {
            Log.e("ProductRepository", "Error refreshing products", e)
        }
    }

    private fun parseImageUrlFromSummary(summary: String): String {
        val doc = Jsoup.parse(summary)
        val img = doc.select("img").first()
        return img?.attr("src") ?: ""
    }

    fun getProductsByType(type: String) = productDao.getProductsByType(type)
}
