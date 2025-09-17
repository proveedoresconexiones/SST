package com.example.loto.ui.recommendation

import android.content.Intent
import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.core.content.FileProvider
import androidx.fragment.app.Fragment
import androidx.fragment.app.viewModels
import androidx.recyclerview.widget.LinearLayoutManager
import com.example.loto.data.model.Client
import com.example.loto.data.model.Quote
import com.example.loto.data.model.QuoteItem
import com.example.loto.databinding.FragmentRecommendationBinding
import com.example.loto.util.PdfGenerator

class RecommendationFragment : Fragment() {

    private var _binding: FragmentRecommendationBinding? = null
    private val binding get() = _binding!!

    private val viewModel: RecommendationViewModel by viewModels()
    private var recommendedProductTypes: List<String>? = null
    private var client: Client? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        arguments?.let {
            recommendedProductTypes = it.getStringArrayList("productTypes")
            client = it.getParcelable("client")
        }
    }

    override fun onCreateView(
        inflater: LayoutInflater, container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = FragmentRecommendationBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)

        val adapter = RecommendationAdapter { product, quantity ->
            viewModel.onQuantityChanged(product, quantity)
        }
        binding.recyclerviewRecommendations.adapter = adapter
        binding.recyclerviewRecommendations.layoutManager = LinearLayoutManager(requireContext())

        recommendedProductTypes?.let {
            viewModel.getRecommendedProducts(it)
        }

        viewModel.recommendedProductsWithQuantities.observe(viewLifecycleOwner) { products ->
            products?.let { adapter.submitList(it) }
        }

        binding.buttonGenerateQuote.setOnClickListener {
            val items = viewModel.recommendedProductsWithQuantities.value?.mapNotNull { (product, quantity) ->
                if (quantity > 0) {
                    QuoteItem(
                        sku = product.sku,
                        description = product.title,
                        quantity = quantity,
                        price = product.price
                    )
                } else {
                    null
                }
            }

            if (client != null && items != null && items.isNotEmpty()) {
                val quote = Quote(client = client!!, items = items)
                generateAndShareQuote(quote)
            }
        }
    }

    private fun generateAndShareQuote(quote: Quote) {
        val pdfFile = PdfGenerator.generateQuotePdf(requireContext(), quote)
        pdfFile?.let {
            val uri = FileProvider.getUriForFile(requireContext(), "${requireContext().packageName}.provider", it)

            val intent = Intent(Intent.ACTION_SEND)
            intent.type = "application/pdf"
            intent.putExtra(Intent.EXTRA_STREAM, uri)
            intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)

            startActivity(Intent.createChooser(intent, "Share Quote"))
        }
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
}
