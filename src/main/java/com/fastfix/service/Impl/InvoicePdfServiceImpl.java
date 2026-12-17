package com.fastfix.service.Impl;

import com.fastfix.entity.Invoice;
import com.fastfix.entity.MaterialUsed;
import com.fastfix.service.InvoicePdfService;


import com.lowagie.text.Document;
import com.lowagie.text.Paragraph;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfTable;
import com.lowagie.text.pdf.PdfWriter;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.security.core.parameters.P;
import org.springframework.stereotype.Service;


import java.io.ByteArrayOutputStream;
import java.io.OutputStream;
import java.math.BigDecimal;
import java.time.format.DateTimeFormatter;

@Service
public class InvoicePdfServiceImpl implements InvoicePdfService {


    @Override
    public byte[] generateInvoicePdf(Invoice invoice) throws  Exception{

        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd.MM.yyyy HH:mm");
        Document document = new Document();
        PdfWriter.getInstance(document,outputStream);
        document.open();

        document.add(new Paragraph("invoice Fast-Fix"));
        document.add(new Paragraph("Invoice Number: " + invoice.getId().toString()));
        document.add(new Paragraph("Date of issue: " + invoice.getCreateAt().format(formatter)));

        document.add(new Paragraph("Client: " + invoice.getCustomer().getCustomerFirstName() + " "
        + (invoice.getCustomer().getCustomerLastName() != null ? invoice.getCustomer().getCustomerLastName() : "")));

        document.add(new Paragraph(" "));

        PdfPTable table = new PdfPTable(4);

        table.addCell("Material");
        table.addCell("amount");
        table.addCell("price per one (Net)");
        table.addCell("Value");

        for (MaterialUsed materialUsed  : invoice.getMaterialUsed()){
            BigDecimal price = materialUsed.getMaterials().getPrice();
            BigDecimal amount = materialUsed.getAmountUsed();

            table.addCell(materialUsed.getMaterials().getName());
            table.addCell(amount.toString());
            table.addCell(price.toString() + "PLN Net");
            table.addCell(price.multiply(amount).toString() + "PLN Net");
        }

        document.add(table);

        document.add(new Paragraph(" "));
        document.add(new Paragraph("Net: " + invoice.getSummaryPriceNet() + "PLN"));
        document.add(new Paragraph("Gross: " + invoice.getSummaryPriceGross() + "PLN"));

        document.close();

        return outputStream.toByteArray();

    }


}
