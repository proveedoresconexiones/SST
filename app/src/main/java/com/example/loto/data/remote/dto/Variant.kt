package com.example.loto.data.remote.dto

import org.simpleframework.xml.Element
import org.simpleframework.xml.Root

@Root(name = "variant", strict = false)
data class Variant @JvmOverloads constructor(
    @field:Element(name = "price", namespace = "s")
    var price: Double = 0.0,
    @field:Element(name = "sku", namespace = "s", required = false)
    var sku: String? = null
)
