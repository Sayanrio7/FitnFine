import React, { forwardRef } from "react";

const InvoiceTemplate = forwardRef(({ order }, ref) => {
  if (!order) return null;

  return (
    <div
      ref={ref}
      style={{
        width: "720px",
        margin: "0 auto",
        padding: "40px",
        background: "#ffffff",
        color: "#000",
        fontFamily: "Arial, sans-serif",
        boxSizing: "border-box",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "30px",
          borderBottom: "2px solid #eee",
          paddingBottom: "15px",
        }}
      >
        <div>
          <h2 style={{ margin: 0 }}>FitnFine</h2>
          <p style={{ margin: "4px 0" }}>Invoice</p>
        </div>

        <div style={{ textAlign: "right", fontSize: "14px", width: "240px" }}>
          <p>
            <b>Order ID:</b> {order._id}
          </p>
          <p>
            <b>Date:</b> {new Date(order.createdAt).toLocaleDateString()}
          </p>
          <p>
            <b>Status:</b> {order.orderStatus}
          </p>
        </div>
      </div>

      {/* ORDER SUMMARY */}
      <div
        style={{
          background: "#f5f5f5",
          padding: "15px",
          borderRadius: "6px",
          marginBottom: "30px",
          fontSize: "14px",
        }}
      >
        <p>
          <b>Payment Method:</b> {order.paymentMethod}
        </p>
        <p>
          <b>Total Items:</b> {order.items.length}
        </p>
      </div>

      {/* ADDRESSES */}
      <div style={{ display: "flex", gap: "60px", marginBottom: "30px" }}>
        <div style={{ flex: 1 }}>
          <h4>Billing Address</h4>
          <p>{order.shippingDetails?.fullName}</p>
          <p>{order.shippingDetails?.address}</p>
          <p>
            {order.shippingDetails?.city}, {order.shippingDetails?.state}
          </p>
          <p>{order.shippingDetails?.pincode}</p>
          <p>{order.shippingDetails?.phone}</p>
        </div>

        <div style={{ flex: 1 }}>
          <h4>Shipping Address</h4>
          <p>{order.shippingDetails?.fullName}</p>
          <p>{order.shippingDetails?.address}</p>
          <p>
            {order.shippingDetails?.city}, {order.shippingDetails?.state}
          </p>
          <p>{order.shippingDetails?.pincode}</p>
          <p>{order.shippingDetails?.phone}</p>
        </div>
      </div>

      {/* PRODUCTS TABLE */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          tableLayout: "fixed",
        }}
      >
        <thead>
          <tr style={{ background: "#f3f3f3" }}>
            <th style={{ ...cell, width: "40%" }}>Product</th>
            <th style={{ ...cell, width: "20%" }}>Qty</th>
            <th style={{ ...cell, width: "20%" }}>Price</th>
            <th style={{ ...cell, width: "20%" }}>Subtotal</th>
          </tr>
        </thead>

        <tbody>
          {order.items.map((item) => (
            <tr key={item._id}>
              <td style={cell}>{item.productName}</td>
              <td style={cell}>{item.quantity}</td>
              <td style={cell}>₹ {item.salePriceAmount}</td>
              <td style={cell}>₹ {item.quantity * item.salePriceAmount}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* TOTAL */}
      <div
        style={{
          marginTop: "30px",
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        <table style={{ width: "260px" }}>
          <tbody>
            {/* Subtotal */}
            {(() => {
              const subtotal = order.items.reduce(
                (sum, item) => sum + item.quantity * item.salePriceAmount,
                0,
              );

              const discount = subtotal - order.totalPrice;

              return (
                <>
                  <tr>
                    <td style={{ padding: "6px 0" }}>Subtotal</td>
                    <td style={{ textAlign: "right" }}>
                      ₹ {subtotal.toFixed(2)}
                    </td>
                  </tr>

                  {/* Discount */}
                  {discount > 0 && (
                    <tr>
                      <td style={{ padding: "6px 0" }}>
                        Discount
                      </td>
                      <td
                        style={{
                          textAlign: "right",
                        }}
                      >
                        - ₹ {discount.toFixed(2)}
                      </td>
                    </tr>
                  )}

                  {/* Total */}
                  <tr
                    style={{
                      fontWeight: "bold",
                      fontSize: "18px",
                      borderTop: "2px solid #000",
                    }}
                  >
                    <td style={{ paddingTop: "8px" }}>Total</td>
                    <td style={{ textAlign: "right", paddingTop: "8px" }}>
                      ₹ {order.totalPrice.toFixed(2)}
                    </td>
                  </tr>
                </>
              );
            })()}
          </tbody>
        </table>
      </div>
    </div>
  );
});

const cell = {
  border: "1px solid #ddd",
  padding: "10px",
  textAlign: "left",
};

export default InvoiceTemplate;
