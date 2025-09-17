package com.example.loto.ui.visit

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.fragment.app.Fragment
import androidx.fragment.app.viewModels
import androidx.recyclerview.widget.LinearLayoutManager
import com.example.loto.databinding.FragmentVisitDetailBinding
import com.example.loto.ui.area.AreaListAdapter

class VisitDetailFragment : Fragment() {

    private var _binding: FragmentVisitDetailBinding? = null
    private val binding get() = _binding!!

    private val visitViewModel: VisitViewModel by viewModels()
    private var visitId: Long = -1

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        arguments?.let {
            visitId = it.getLong("visitId")
        }
    }

    override fun onCreateView(
        inflater: LayoutInflater, container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = FragmentVisitDetailBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)

        val adapter = AreaListAdapter { area ->
            // Handle area click, navigate to photo screen
        }
        binding.recyclerviewAreas.adapter = adapter
        binding.recyclerviewAreas.layoutManager = LinearLayoutManager(requireContext())

        visitViewModel.getAreasForVisit(visitId)
        visitViewModel.areas.observe(viewLifecycleOwner) { areas ->
            areas?.let { adapter.submitList(it) }
        }

        binding.buttonAddArea.setOnClickListener {
            val areaName = binding.editTextAddArea.text.toString()
            if (areaName.isNotEmpty()) {
                visitViewModel.addArea(visitId, areaName)
                binding.editTextAddArea.text.clear()
            }
        }
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
}
