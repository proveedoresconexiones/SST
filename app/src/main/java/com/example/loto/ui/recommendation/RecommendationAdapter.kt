package com.example.loto.ui.recommendation

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.EditText
import android.widget.ImageView
import android.widget.TextView
import androidx.core.widget.doOnTextChanged
import androidx.recyclerview.widget.DiffUtil
import androidx.recyclerview.widget.ListAdapter
import androidx.recyclerview.widget.RecyclerView
import coil.load
import com.example.loto.R
import com.example.loto.data.model.Product

class RecommendationAdapter(private val onQuantityChanged: (Product, Int) -> Unit) :
    ListAdapter<Pair<Product, Int>, RecommendationAdapter.RecommendationViewHolder>(ProductsComparator()) {

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): RecommendationViewHolder {
        return RecommendationViewHolder.create(parent)
    }

    override fun onBindViewHolder(holder: RecommendationViewHolder, position: Int) {
        val (product, quantity) = getItem(position)
        holder.bind(product, quantity, onQuantityChanged)
    }

    class RecommendationViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
        private val nameTextView: TextView = itemView.findViewById(R.id.textViewProductName)
        private val imageView: ImageView = itemView.findViewById(R.id.imageViewProduct)
        private val quantityEditText: EditText = itemView.findViewById(R.id.editTextQuantity)

        fun bind(product: Product, quantity: Int, onQuantityChanged: (Product, Int) -> Unit) {
            nameTextView.text = product.title
            imageView.load(product.imageUrl)
            quantityEditText.setText(quantity.toString())

            quantityEditText.doOnTextChanged { text, _, _, _ ->
                val newQuantity = text.toString().toIntOrNull() ?: 0
                onQuantityChanged(product, newQuantity)
            }
        }

        companion object {
            fun create(parent: ViewGroup): RecommendationViewHolder {
                val view: View = LayoutInflater.from(parent.context)
                    .inflate(R.layout.recyclerview_item_recommendation, parent, false)
                return RecommendationViewHolder(view)
            }
        }
    }

    class ProductsComparator : DiffUtil.ItemCallback<Pair<Product, Int>>() {
        override fun areItemsTheSame(oldItem: Pair<Product, Int>, newItem: Pair<Product, Int>): Boolean {
            return oldItem.first.id == newItem.first.id
        }

        override fun areContentsTheSame(oldItem: Pair<Product, Int>, newItem: Pair<Product, Int>): Boolean {
            return oldItem == newItem
        }
    }
}
