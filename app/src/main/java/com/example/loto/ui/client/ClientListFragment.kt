package com.example.loto.ui.client

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.fragment.app.Fragment
import androidx.fragment.app.viewModels
import androidx.recyclerview.widget.LinearLayoutManager
import com.example.loto.databinding.FragmentClientListBinding

class ClientListFragment : Fragment() {

    private var _binding: FragmentClientListBinding? = null
    private val binding get() = _binding!!

    private val clientViewModel: ClientViewModel by viewModels()

    override fun onCreateView(
        inflater: LayoutInflater, container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = FragmentClientListBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)

        val adapter = ClientListAdapter { client ->
            // Handle client click, navigate to detail screen
        }
        binding.recyclerview.adapter = adapter
        binding.recyclerview.layoutManager = LinearLayoutManager(requireContext())

        clientViewModel.allClients.observe(viewLifecycleOwner) { clients ->
            clients?.let { adapter.submitList(it) }
        }

        binding.fab.setOnClickListener {
            // Navigate to detail screen to add a new client
        }
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
}
