package com.example.loto.ui.recommendation

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.LiveData
import androidx.lifecycle.MutableLiveData
import androidx.lifecycle.viewModelScope
import com.example.loto.data.local.LotoDatabase
import com.example.loto.data.model.Product
import com.example.loto.data.repository.ProductRepository
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.launch

class RecommendationViewModel(application: Application) : AndroidViewModel(application) {

    private val productRepository: ProductRepository

    private val _recommendedProductsWithQuantities = MutableLiveData<List<Pair<Product, Int>>>()
    val recommendedProductsWithQuantities: LiveData<List<Pair<Product, Int>>> = _recommendedProductsWithQuantities

    private val productQuantities = mutableMapOf<String, Int>()

    init {
        val productDao = LotoDatabase.getDatabase(application).productDao()
        productRepository = ProductRepository(productDao)
    }

    fun getRecommendedProducts(productTypes: List<String>) {
        viewModelScope.launch {
            val productList = mutableListOf<Product>()
            val uniqueProductTypes = productTypes.distinct()

            // Always add "etiquetas"
            if (!uniqueProductTypes.any { it.contains("Tarjeta", ignoreCase = true) }) {
                val labels = productRepository.getProductsByType("%Tarjeta%").first()
                productList.addAll(labels)
            }

            uniqueProductTypes.forEach { type ->
                val products = productRepository.getProductsByType("%$type%").first()
                productList.addAll(products)
            }

            val distinctProducts = productList.distinctBy { it.id }

            _recommendedProductsWithQuantities.value = distinctProducts.map { product ->
                product to (productQuantities[product.id] ?: 0)
            }
        }
    }

    fun onQuantityChanged(product: Product, quantity: Int) {
        productQuantities[product.id] = quantity
    }
}
