package com.example.loto.util

import android.content.Context
import android.util.Log
import com.example.loto.data.model.Quote
import com.itextpdf.kernel.pdf.PdfDocument
import com.itextpdf.kernel.pdf.PdfWriter
import com.itextpdf.layout.Document
import com.itextpdf.layout.element.Cell
import com.itextpdf.layout.element.Paragraph
import com.itextpdf.layout.element.Table
import com.itextpdf.layout.property.TextAlignment
import com.itextpdf.layout.property.UnitValue
import java.io.File
import java.text.SimpleDateFormat
import java.util.*

object PdfGenerator {

    fun generateQuotePdf(context: Context, quote: Quote): File? {
        val pdfFile = File(context.cacheDir, "quote_${quote.client.name}.pdf")
        try {
            val writer = PdfWriter(pdfFile)
            val pdf = PdfDocument(writer)
            val document = Document(pdf)

            // Title
            document.add(Paragraph("Quote").setBold().setFontSize(20f).setTextAlignment(TextAlignment.CENTER))

        // Date
        val sdf = SimpleDateFormat("dd/MM/yyyy", Locale.getDefault())
        document.add(Paragraph("Date: ${sdf.format(quote.date)}").setTextAlignment(TextAlignment.RIGHT))

        // Client Info
        document.add(Paragraph("Client Information").setBold().setMarginTop(20f))
        document.add(Paragraph("Name: ${quote.client.name}"))
        document.add(Paragraph("NIT: ${quote.client.nit}"))
        document.add(Paragraph("Contact: ${quote.client.contactName}"))
        document.add(Paragraph("Phone: ${quote.client.phone}"))
        document.add(Paragraph("Address: ${quote.client.address}"))

        // Table
        val table = Table(UnitValue.createPercentArray(floatArrayOf(1f, 3f, 1f, 1f, 1f))).useAllAvailableWidth()
        table.setMarginTop(20f)

        // Headers
        table.addHeaderCell(Cell().add(Paragraph("SKU").setBold()))
        table.addHeaderCell(Cell().add(Paragraph("Description").setBold()))
        table.addHeaderCell(Cell().add(Paragraph("Quantity").setBold()))
        table.addHeaderCell(Cell().add(Paragraph("Price").setBold()))
        table.addHeaderCell(Cell().add(Paragraph("Subtotal").setBold()))

        var total = 0.0
        // Items
        for (item in quote.items) {
            table.addCell(item.sku ?: "")
            table.addCell(item.description)
            table.addCell(item.quantity.toString())
            table.addCell(String.format("%.2f", item.price))
            table.addCell(String.format("%.2f", item.getSubtotal()))
            total += item.getSubtotal()
        }

        document.add(table)

        // Total
        document.add(Paragraph("Total: ${String.format("%.2f", total)}").setBold().setTextAlignment(TextAlignment.RIGHT).setMarginTop(20f))

        document.close()
        return pdfFile
        } catch (e: Exception) {
            Log.e("PdfGenerator", "Error generating PDF", e)
            return null
        }
    }
}
