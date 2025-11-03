import React from "react";
import "./policy.css";

function Terms_of_Use() {
  return (
    <section id="termsofuse" className="policy-common mb-5">
      <div className="container my-5">
        <h1 className="text-center mb-4">I. Terms of Use</h1>

        <section className="underline">
          <h2>1.1 Acceptance of Terms</h2>
          <p>
            By accessing and using MyApp's services, you agree to comply with and
            be bound by these Terms of Use. If you do not agree to these terms,
            please do not use our services.
          </p>
        </section>

        <section className="underline">
          <h2>1.2 User Responsibilities</h2>
          <p>
            Users are responsible for maintaining the confidentiality of their
            account information and for all activities that occur under their
            account. You agree to use our services only for lawful purposes and
            in accordance with these Terms of Use.
          </p>
        </section>

        <section className="underline">
          <h2>1.3 Intellectual Property</h2>
          <p>
            All content on MyApp, including text, graphics, logos, and software,
            is the property of MyApp or its licensors and is protected by
            intellectual property laws. You may not use, reproduce, or distribute
            any content from our services without prior written permission.
          </p>
        </section>

        <section className="underline">
          <h2>1.4 Limitation of Liability</h2>
          <p>
            MyApp shall not be liable for any direct, indirect, incidental,
            special, or consequential damages arising out of or in connection with
            your use of our services. This includes, but is not limited to,
            damages for loss of profits, data, or other intangible losses.
          </p>
        </section>
      </div>
    </section>
  );
}

export default Terms_of_Use;
