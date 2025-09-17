package com.example.loto.ui.visit

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.fragment.app.Fragment
import androidx.fragment.app.viewModels
import androidx.recyclerview.widget.LinearLayoutManager
import com.example.loto.databinding.FragmentVisitListBinding

class VisitListFragment : Fragment() {

    private var _binding: FragmentVisitListBinding? = null
    private val binding get() = _binding!!

    private val visitViewModel: VisitViewModel by viewModels()
    private var clientId: Long = -1

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        arguments?.let {
            clientId = it.getLong("clientId")
        }
    }

    override fun onCreateView(
        inflater: LayoutInflater, container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = FragmentVisitListBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)

        val adapter = VisitListAdapter { visit ->
            // Handle visit click, navigate to detail screen
        }
        binding.recyclerviewVisits.adapter = adapter
        binding.recyclerviewVisits.layoutManager = LinearLayoutManager(requireContext())

        visitViewModel.getVisitsForClient(clientId)
        visitViewModel.visits.observe(viewLifecycleOwner) { visits ->
            visits?.let { adapter.submitList(it) }
        }

        binding.fabAddVisit.setOnClickListener {
            visitViewModel.addVisit(clientId)
        }
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
}
