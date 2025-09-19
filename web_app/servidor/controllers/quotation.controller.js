const PDFDocument = require('pdfkit');
const Visit = require('../models/visit.model');
const fs = require('fs');

exports.generateQuotationPDF = async (req, res) => {
    try {
        const { visitId } = req.params;
        // Deep populate to get all the necessary data
        const visit = await Visit.findById(visitId)
            .populate('client')
            .populate({
                path: 'areas',
                populate: {
                    path: 'photos',
                    populate: {
                        path: 'recommendations' // This should populate the product details
                    }
                }
            });

        if (!visit) {
            return res.status(404).send('Visit not found');
        }

        const doc = new PDFDocument({ margin: 50 });

        const filename = `Cotizacion-${visit.client.name.replace(/\s/g, '_')}-${new Date().toISOString().split('T')[0]}.pdf`;
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);

        doc.pipe(res);

        // Header
        doc.fontSize(20).text('Cotización de Seguridad - Bloqueo y Etiquetado', { align: 'center' });
        doc.moveDown(2);

        // Client Info
        doc.fontSize(16).text('Datos del Cliente', { underline: true });
        doc.moveDown();
        doc.fontSize(12).text(`Nombre: ${visit.client.name}`);
        doc.text(`NIT: ${visit.client.nit}`);
        doc.text(`Contacto: ${visit.client.contactName || 'N/A'}`);
        doc.text(`Fecha de Visita: ${new Date(visit.date).toLocaleDateString()}`);
        doc.moveDown(2);

        // Areas and Risks
        doc.fontSize(16).text('Análisis de Riesgos y Recomendaciones', { underline: true });
        doc.moveDown();

        let grandTotal = 0;

        for (const area of visit.areas) {
            doc.fontSize(14).fillColor('blue').text(`Área: ${area.name}`, { underline: true });
            doc.moveDown(0.5);

            for (const photo of area.photos) {
                if (fs.existsSync(photo.imageUrl)) {
                    doc.image(photo.imageUrl, { fit: [250, 250], align: 'center' });
                    doc.moveDown(0.5);
                }

                doc.fontSize(12).fillColor('black').text('Riesgos Identificados:', { underline: true });
                doc.fillColor('black').text(photo.risks || 'No se analizaron riesgos para esta foto.');
                doc.moveDown(0.5);

                doc.text('Productos Recomendados:', { underline: true });
                if (photo.recommendations && photo.recommendations.length > 0) {
                    let areaSubtotal = 0;
                    photo.recommendations.forEach(prod => {
                        const price = parseFloat(prod.price.replace(/[^0-9.-]/g, ''));
                        if (!isNaN(price)) {
                            areaSubtotal += price;
                        }
                        doc.text(`- ${prod.name}: $${(price || 0).toLocaleString('es-CO')}`);
                    });
                    grandTotal += areaSubtotal;
                    doc.moveDown(0.5);
                    doc.fontSize(10).text(`Subtotal para este riesgo: $${areaSubtotal.toLocaleString('es-CO')}`);
                } else {
                    doc.text('No se recomendaron productos.');
                }
                doc.moveDown(1.5);
            }
        }

        doc.moveDown(2);
        doc.fontSize(18).text(`Total General de la Cotización: $${grandTotal.toLocaleString('es-CO')}`, { align: 'right' });


        // Finalize the PDF
        doc.end();

    } catch (error) {
        console.error('Error generating PDF:', error);
        res.status(500).send('Error generating PDF quotation.');
    }
};
