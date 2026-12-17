package com.fastfix.service;

import com.fastfix.entity.Invoice;

public interface InvoicePdfService {
    byte[] generateInvoicePdf(Invoice invoice) throws  Exception;
}
