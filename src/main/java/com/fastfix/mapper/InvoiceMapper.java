package com.fastfix.mapper;

import com.fastfix.dto.InvoiceDto;
import com.fastfix.entity.Invoice;

import java.util.Base64;

public class InvoiceMapper {
    public static InvoiceDto invoiceDto(Invoice invoice){

        String customerLastName= null;
        String base64File = null;
        if (invoice.getInvoicePdf() != null){
            base64File = Base64.getEncoder().encodeToString(invoice.getInvoicePdf());
        }
        if (invoice.getCustomer().getCustomerLastName() != null){
            customerLastName = invoice.getCustomer().getCustomerLastName();
        }
        return new InvoiceDto(invoice.getId(),invoice.getCreateAt(),invoice.getSummaryPriceGross()
        ,invoice.getSummaryPriceNet(),invoice.getDeviceIntake().getId(),
                invoice.getMaterialUsed().stream().map(MaterialsUsedMapper :: materialUsedDto).toList()
        ,invoice.getCompletedBy().getFirstName(),invoice.getCompletedBy().getLastName(),
                invoice.getCustomer().getCustomerFirstName(),customerLastName,base64File);
    }
}
