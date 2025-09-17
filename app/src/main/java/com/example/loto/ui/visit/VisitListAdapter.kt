package com.example.loto.ui.visit

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.TextView
import androidx.recyclerview.widget.DiffUtil
import androidx.recyclerview.widget.ListAdapter
import androidx.recyclerview.widget.RecyclerView
import com.example.loto.R
import com.example.loto.data.model.Visit
import java.text.SimpleDateFormat
import java.util.*

class VisitListAdapter(private val onItemClicked: (Visit) -> Unit) :
    ListAdapter<Visit, VisitListAdapter.VisitViewHolder>(VisitsComparator()) {

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): VisitViewHolder {
        return VisitViewHolder.create(parent)
    }

    override fun onBindViewHolder(holder: VisitViewHolder, position: Int) {
        val current = getItem(position)
        holder.bind(current)
        holder.itemView.setOnClickListener {
            onItemClicked(current)
        }
    }

    class VisitViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
        private val dateTextView: TextView = itemView.findViewById(R.id.textViewDate)

        fun bind(visit: Visit) {
            val sdf = SimpleDateFormat("dd/MM/yyyy HH:mm", Locale.getDefault())
            dateTextView.text = sdf.format(visit.date)
        }

        companion object {
            fun create(parent: ViewGroup): VisitViewHolder {
                val view: View = LayoutInflater.from(parent.context)
                    .inflate(R.layout.recyclerview_item_visit, parent, false)
                return VisitViewHolder(view)
            }
        }
    }

    class VisitsComparator : DiffUtil.ItemCallback<Visit>() {
        override fun areItemsTheSame(oldItem: Visit, newItem: Visit): Boolean {
            return oldItem.id == newItem.id
        }

        override fun areContentsTheSame(oldItem: Visit, newItem: Visit): Boolean {
            return oldItem == newItem
        }
    }
}
