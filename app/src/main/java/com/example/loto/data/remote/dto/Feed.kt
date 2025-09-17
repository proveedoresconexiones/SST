package com.example.loto.data.remote.dto

import org.simpleframework.xml.ElementList
import org.simpleframework.xml.Root

@Root(name = "feed", strict = false)
data class Feed @JvmOverloads constructor(
    @field:ElementList(inline = true, name = "entry")
    var entries: List<Entry> = mutableListOf()
)
