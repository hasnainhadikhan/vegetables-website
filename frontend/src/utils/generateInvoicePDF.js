import { jsPDF } from 'jspdf';
import 'jspdf-autotable';

export const generateInvoicePDF = (order) => {
  const doc = new jsPDF();
  
  doc.setFontSize(20);
  doc.text('FRESHLINE INVOICE', 105, 20, { align: 'center' });
  
  doc.setFontSize(12);
  doc.text(`Order ID: ${order.id}`, 20, 40);
  doc.text(`Date: ${new Date(order.createdAt).toLocaleDateString()}`, 20, 50);
  doc.text(`Customer: ${order.customerName}`, 20, 60);
  
  const tableData = order.items.map(item => [
    item.name,
    item.quantity,
    `$${item.price}`,
    `$${(item.quantity * item.price).toFixed(2)}`
  ]);
  
  doc.autoTable({
    startY: 70,
    head: [['Product', 'Qty', 'Price', 'Total']],
    body: tableData,
  });
  
  const finalY = doc.lastAutoTable.finalY;
  doc.text(`Total Amount: $${order.total.toFixed(2)}`, 140, finalY + 20);
  
  doc.save(`Invoice_${order.id}.pdf`);
};
