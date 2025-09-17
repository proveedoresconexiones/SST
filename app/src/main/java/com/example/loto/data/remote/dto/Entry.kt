package com.example.loto.data.remote.dto

import org.simpleframework.xml.Element
import org.simpleframework.xml.Root

@Root(name = "entry", strict = false)
data class Entry @JvmOverloads constructor(
    @field:Element(name = "id")
    var id: String = "",

    @field:Element(name = "title")
    var title: String = "",

    @field:Element(name = "type", namespace = "s")
    var type: String = "",

    @field:Element(name = "vendor", namespace = "s")
    var vendor: String = "",

    @field:Element(name = "summary")
    var summary: String = "",

    @field:Element(name = "variant", namespace = "s")
    var variant: Variant = Variant()
)
