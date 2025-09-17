package com.example.loto.ui.photo

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.fragment.app.Fragment
import androidx.fragment.app.viewModels
import androidx.recyclerview.widget.GridLayoutManager
import com.example.loto.databinding.FragmentPhotoListBinding
import com.example.loto.ui.visit.VisitViewModel

class PhotoListFragment : Fragment() {

    private var _binding: FragmentPhotoListBinding? = null
    private val binding get() = _binding!!

    private val visitViewModel: VisitViewModel by viewModels()
    private var areaId: Long = -1

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        arguments?.let {
            areaId = it.getLong("areaId")
        }
    }

    override fun onCreateView(
        inflater: LayoutInflater, container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = FragmentPhotoListBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)

        val adapter = PhotoListAdapter { photo ->
            // Handle photo click, maybe show a larger view
        }
        binding.recyclerviewPhotos.adapter = adapter
        binding.recyclerviewPhotos.layoutManager = GridLayoutManager(requireContext(), 2)

        visitViewModel.getPhotosForArea(areaId)
        visitViewModel.photos.observe(viewLifecycleOwner) { photos ->
            photos?.let { adapter.submitList(it) }
        }

        binding.fabAddPhoto.setOnClickListener {
            // This is where the camera would be launched.
            // For now, we'll just add a placeholder photo record.
            visitViewModel.addPhoto(areaId, "/path/to/placeholder.jpg")
        }
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
}
