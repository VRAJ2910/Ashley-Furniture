import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { useCart } from '../context/CartContext';
import { CheckCircle, Download, Printer, Home, Package } from 'lucide-react';

export default function OrderConfirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  const { clearCart } = useCart();
  const invoiceRef = useRef();
  const orderCleared = useRef(false);

  const { orderId, orderDetails } = location.state || {};

  useEffect(() => {
    if (!orderId || !orderDetails) {
      navigate('/cart');
      return;
    }

    // Clear cart only once
    if (!orderCleared.current) {
      clearCart();
      orderCleared.current = true;
    }
  }, [orderId, orderDetails, navigate, clearCart]);

  if (!orderId || !orderDetails) {
    return null;
  }

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    // Create a simple HTML invoice for download
    const invoiceContent = invoiceRef.current.innerHTML;
    const printWindow = window.open('', '', 'height=600,width=800');
    printWindow.document.write('<html><head><title>Invoice</title>');
    printWindow.document.write('<style>');
    printWindow.document.write(`
      body { font-family: Arial, sans-serif; padding: 20px; }
      .invoice-header { text-align: center; margin-bottom: 30px; }
      .invoice-details { margin-bottom: 20px; }
      table { width: 100%; border-collapse: collapse; margin: 20px 0; }
      th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
      th { background-color: #f8f9fa; font-weight: bold; }
      .total-row { font-weight: bold; font-size: 1.1em; }
      .text-right { text-align: right; }
    `);
    printWindow.document.write('</style></head><body>');
    printWindow.document.write(invoiceContent);
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Success Message */}
      <div className="text-center mb-8 animate-fadeIn">
        <CheckCircle size={80} className="mx-auto text-green-500 mb-4" />
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Order Placed Successfully!</h1>
        <p className="text-xl text-gray-600">Thank you for your purchase</p>
        <p className="text-lg text-gray-500 mt-2">Order ID: <span className="font-mono font-bold">{orderId}</span></p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4 justify-center mb-8">
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          <Printer size={20} />
          Print Invoice
        </button>
        <button
          onClick={handleDownloadPDF}
          className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors"
        >
          <Download size={20} />
          Download PDF
        </button>
        <Link
          to="/shop"
          className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors"
        >
          <Home size={20} />
          Continue Shopping
        </Link>
      </div>

      {/* Invoice */}
      <div ref={invoiceRef} className="bg-white rounded-lg shadow-lg p-8 print:shadow-none">
        {/* Invoice Header */}
        <div className="border-b-2 border-gray-300 pb-6 mb-6">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">INVOICE</h2>
              <p className="text-gray-600">Ashley Furniture Store</p>
              <p className="text-gray-600">123 Furniture Street</p>
              <p className="text-gray-600">New York, NY 10001</p>
              <p className="text-gray-600">Phone: (555) 123-4567</p>
            </div>
            <div className="text-right">
              <div className="mb-4">
                <Package size={48} className="inline-block text-gray-800" />
              </div>
              <p className="text-sm text-gray-600">Order Date</p>
              <p className="font-semibold text-gray-800">{orderDetails.orderDate}</p>
              <p className="text-sm text-gray-600 mt-2">Order ID</p>
              <p className="font-mono font-bold text-gray-800">{orderId}</p>
            </div>
          </div>
        </div>

        {/* Customer Information */}
        <div className="mb-6">
          <h3 className="text-xl font-bold text-gray-800 mb-3">Bill To:</h3>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="font-semibold text-gray-800">{orderDetails.customerInfo.fullName}</p>
            <p className="text-gray-600">{orderDetails.customerInfo.email}</p>
            <p className="text-gray-600">{orderDetails.customerInfo.mobile}</p>
            <p className="text-gray-600 mt-2">
              {orderDetails.customerInfo.addressLine1}
              {orderDetails.customerInfo.addressLine2 && `, ${orderDetails.customerInfo.addressLine2}`}
            </p>
            <p className="text-gray-600">
              {orderDetails.customerInfo.city}, {orderDetails.customerInfo.state} - {orderDetails.customerInfo.pincode}
            </p>
          </div>
        </div>

        {/* Order Items */}
        <div className="mb-6">
          <h3 className="text-xl font-bold text-gray-800 mb-3">Order Items:</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-100">
                  <th className="px-4 py-3 text-left">Item</th>
                  <th className="px-4 py-3 text-center">Quantity</th>
                  <th className="px-4 py-3 text-right">Price</th>
                  <th className="px-4 py-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {orderDetails.items.map((item, index) => (
                  <tr key={index} className="border-b border-gray-200">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded print:w-12 print:h-12"
                        />
                        <div>
                          <p className="font-semibold text-gray-800">{item.name}</p>
                          <p className="text-sm text-gray-600">{item.category}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center">{item.quantity}</td>
                    <td className="px-4 py-3 text-right">${item.price.toFixed(2)}</td>
                    <td className="px-4 py-3 text-right font-semibold">
                      ${(item.price * item.quantity).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Price Summary */}
        <div className="border-t-2 border-gray-300 pt-4">
          <div className="flex justify-end">
            <div className="w-full md:w-1/2">
              <div className="space-y-2">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal:</span>
                  <span className="font-semibold">${orderDetails.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>GST (18%):</span>
                  <span className="font-semibold">${orderDetails.gst.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping Charges:</span>
                  <span className="font-semibold">
                    {orderDetails.shippingCharges === 0 ? 'FREE' : `$${orderDetails.shippingCharges.toFixed(2)}`}
                  </span>
                </div>
                <div className="border-t-2 border-gray-300 pt-2 mt-2">
                  <div className="flex justify-between text-xl font-bold text-gray-800">
                    <span>Total Amount:</span>
                    <span>${orderDetails.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-600">Payment Method</p>
              <p className="font-semibold text-gray-800">{orderDetails.paymentMethod}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Payment Status</p>
              <p className="font-semibold text-green-600">
                {orderDetails.paymentMethod === 'Cash on Delivery' ? 'Pending' : 'Paid'}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-gray-200 text-center text-gray-600">
          <p className="text-sm">Thank you for shopping with Ashley Furniture!</p>
          <p className="text-sm mt-2">For any queries, contact us at support@ashleyfurniture.com</p>
          <p className="text-xs mt-4 text-gray-500">This is a computer-generated invoice and does not require a signature.</p>
        </div>
      </div>

      {/* Delivery Information */}
      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-3">What's Next?</h3>
        <ul className="space-y-2 text-gray-700">
          <li className="flex items-start gap-2">
            <span className="text-blue-600 font-bold">•</span>
            <span>You will receive an order confirmation email shortly.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 font-bold">•</span>
            <span>Your order will be processed within 1-2 business days.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 font-bold">•</span>
            <span>Estimated delivery: 5-7 business days.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 font-bold">•</span>
            <span>Track your order status in your account dashboard.</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
