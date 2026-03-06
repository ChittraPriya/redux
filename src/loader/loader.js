import { loadFromStorage } from "../helper";

export const invoiceLoader = () => {
  return {
    items: loadFromStorage("invoice_items", []),
    invoice: loadFromStorage("invoice_data", null),
  };
};