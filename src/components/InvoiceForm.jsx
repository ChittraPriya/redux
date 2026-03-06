import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
import InvoiceItem from "./InvoiceItem";
import { saveToStorage } from "../helper";

const InvoiceForm = () => {
  const generateInvoiceNumber = () => `INV-${Date.now()}`;

  const { items: loadedItems, invoice: loadedInvoice } = useLoaderData();

  const [items, setItems] = useState(loadedItems || []);

  const [invoice, setInvoice] = useState(() => {
    if (loadedInvoice) return loadedInvoice;

    return {
      isOpen: false,
      name: "",
      email: "",
      address: "",
      invoiceNumber: generateInvoiceNumber(),
      currentDate: new Date().toISOString(),
      billFrom: "Priya Enterprises",
      billFromEmail: "priya@gmail.com",
      billFromAddress: "Vellore, Tamil Nadu",
      notes: "",
      subTotal: "0.00",
      taxRate: 0,
      taxAmount: "0.00",
    };
  });

  useEffect(() => {
    saveToStorage("invoice_data", invoice);
  }, [invoice]);

  const handleInvoiceChange = (e) => {
    const { name, value } = e.target;
    setInvoice((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="max-w-10xl mx-auto bg-white shadow-md rounded-lg p-6">
      {/* Header */}
      <div className="flex justify-between mb-6">
        <p className="font-medium">
          Current Date: {new Date().toLocaleDateString("en-GB")}
        </p>
        <p className="font-medium">
          Invoice Number: {invoice.invoiceNumber}
        </p>
      </div>

      <hr className="mb-6" />

      {/* Customer Details */}
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h2 className="font-semibold mb-2">Customer Details</h2>
          <input
            type="text"
            name="name"
            placeholder="Enter name"
            value={invoice.name}
            onChange={handleInvoiceChange}
            className="ml-3 mb-2 p-1 border rounded w-full"
          />
          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={invoice.email}
            onChange={handleInvoiceChange}
            className="ml-3 mb-2 p-1 border rounded w-full"
          />
          <input
            type="text"
            name="address"
            placeholder="Enter address"
            value={invoice.address}
            onChange={handleInvoiceChange}
            className="ml-3 mb-3 p-1 border rounded w-full"
          />
        </div>

        {/* Bill From */}
        <div>
          <h2 className="font-semibold mb-2">Bill From</h2>
          <div className="bg-gray-100 p-2 rounded mb-1">
            Priya Enterprises
          </div>
          <div className="bg-gray-100 p-2 rounded mb-1">
            priya@gmail.com
          </div>
          <div className="bg-gray-100 p-2 rounded mb-1">
            Vellore, Tamil Nadu
          </div>
        </div>
      </div>

      <InvoiceItem items={items} setItems={setItems} />
    </div>
  );
};

export default InvoiceForm;