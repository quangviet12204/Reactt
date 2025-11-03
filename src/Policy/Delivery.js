import React from "react";
import "./policy.css"; 

function Deli() {
  return (
    <section id="deliverypolicy" className="policy-common mb-5">
      <div className="container my-5">
        <h1 className="text-center mb-4">II. Delivery Policy</h1>

        <section className="underline">
          <h2>2.1 Delivery Timeframes</h2>
          <p>
            We strive to process and ship all orders within 2–3 business days.
            Delivery times may vary based on your location and the shipping
            method selected at checkout. Standard delivery typically takes 5–7
            business days, while expedited options are available for faster
            service.
          </p>
        </section>

        <section className="underline">
          <h2>2.2 Shipping Costs</h2>
          <p>
            Shipping costs are calculated based on the weight of your order and
            the delivery destination. We offer free standard shipping on orders
            over $50. For orders under this amount, shipping fees will be
            displayed at checkout.
          </p>
        </section>

        <section className="underline">
          <h2>2.3 Tracking Your Order</h2>
          <p>
            Once your order has been shipped, you will receive a confirmation
            email with a tracking number. You can use this number to monitor the
            status of your delivery through our carrier's website.
          </p>
        </section>

        <section className="underline">
          <h2>2.4 Delivery Issues</h2>
          <p>
            If you experience any issues with your delivery, such as delays or
            damaged items, please contact our customer service team within 7
            days of receiving your order. We will work with you to resolve the
            issue promptly.
          </p>
        </section>

        <section className="underline">
          <h2>2.5 International Shipping</h2>
          <p>
            We offer international shipping to select countries. Please note
            that international orders may be subject to customs fees and import
            duties, which are the responsibility of the recipient.
          </p>
        </section>

        <section>
          <p>
            Thank you for choosing <strong>MyApp</strong>. We look forward to
            serving you!
          </p>
        </section>
      </div>
    </section>
  );
}

export default Deli;
