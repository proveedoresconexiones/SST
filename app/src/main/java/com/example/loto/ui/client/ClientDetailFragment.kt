package com.example.loto.ui.client

import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.fragment.app.Fragment
import androidx.fragment.app.viewModels
import com.example.loto.data.model.Client
import com.example.loto.databinding.FragmentClientDetailBinding

class ClientDetailFragment : Fragment() {

    private var _binding: FragmentClientDetailBinding? = null
    private val binding get() = _binding!!

    private val clientViewModel: ClientViewModel by viewModels()

    override fun onCreateView(
        inflater: LayoutInflater, container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = FragmentClientDetailBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)

        binding.buttonSave.setOnClickListener {
            val nit = binding.editTextNit.text.toString()
            val name = binding.editTextName.text.toString()
            val contactName = binding.editTextContactName.text.toString()
            val phone = binding.editTextPhone.text.toString()
            val address = binding.editTextAddress.text.toString()
            val companyType = binding.editTextCompanyType.text.toString()

            if (inputCheck(nit, name, contactName, phone, address, companyType)) {
                val client = Client(
                    nit = nit,
                    name = name,
                    contactName = contactName,
                    phone = phone,
                    address = address,
                    companyType = companyType
                )
                clientViewModel.insert(client)
                // Navigate back to the list
            }
        }
    }

    private fun inputCheck(
        nit: String,
        name: String,
        contactName: String,
        phone: String,
        address: String,
        companyType: String
    ): Boolean {
        return nit.isNotEmpty() && name.isNotEmpty() && contactName.isNotEmpty() && phone.isNotEmpty() && address.isNotEmpty() && companyType.isNotEmpty()
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
}
