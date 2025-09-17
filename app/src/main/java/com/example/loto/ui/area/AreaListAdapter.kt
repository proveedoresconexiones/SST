package com.example.loto.ui.area

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.TextView
import androidx.recyclerview.widget.DiffUtil
import androidx.recyclerview.widget.ListAdapter
import androidx.recyclerview.widget.RecyclerView
import com.example.loto.R
import com.example.loto.data.model.Area

class AreaListAdapter(private val onItemClicked: (Area) -> Unit) :
    ListAdapter<Area, AreaListAdapter.AreaViewHolder>(AreasComparator()) {

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): AreaViewHolder {
        return AreaViewHolder.create(parent)
    }

    override fun onBindViewHolder(holder: AreaViewHolder, position: Int) {
        val current = getItem(position)
        holder.bind(current)
        holder.itemView.setOnClickListener {
            onItemClicked(current)
        }
    }

    class AreaViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
        private val nameTextView: TextView = itemView.findViewById(R.id.textViewName)

        fun bind(area: Area) {
            nameTextView.text = area.name
        }

        companion object {
            fun create(parent: ViewGroup): AreaViewHolder {
                val view: View = LayoutInflater.from(parent.context)
                    .inflate(R.layout.recyclerview_item_area, parent, false)
                return AreaViewHolder(view)
            }
        }
    }

    class AreasComparator : DiffUtil.ItemCallback<Area>() {
        override fun areItemsTheSame(oldItem: Area, newItem: Area): Boolean {
            return oldItem.id == newItem.id
        }

        override fun areContentsTheSame(oldItem: Area, newItem: Area): Boolean {
            return oldItem == newItem
        }
    }
}
