/* eslint-disable react/jsx-pascal-case */
import React, { useEffect }  from "react";
import Terms_of_Use from "./Terms_of_Use";
import Delivery from "./Delivery";
import Return from "./Return";
import Person from "./Person";
import WarrantyPolicy from "./Warranty";

import "bootstrap/dist/css/bootstrap.min.css";
import "./policy.css";


function Policy() {
  useEffect(() => {
    const bootstrap = require("bootstrap/dist/js/bootstrap.bundle.min.js");
    const scrollSpy = new bootstrap.ScrollSpy(document.body, {
      target: ".policy-sidebar",
      offset: 100,
    });
    return () => scrollSpy.dispose?.(); //ScrollSpy mục tương ứng trong sidebar tự động sáng lên
  }, []);
  return (
    <section className="terms-of-use">
      <div
        className="container mt-5 mb-5"
        data-bs-spy="scroll"
        data-bs-target=".policy-sidebar"
        data-bs-offset="100"
        tabIndex="0"
      >
        <div className="row">
          {/* SIDEBAR */}
          <aside className="col-12 col-md-3 col-lg-2 bg-light p-3 border-end policy-sidebar">
            <h5 className="mb-4">Policy</h5>
            <ul className="nav flex-column">
              <li className="nav-item mb-2">
                <a className="nav-link text-dark" href="#termsofuse">
                  I. Terms of Use
                </a>
              </li>
              <li className="nav-item mb-2">
                <a className="nav-link text-dark" href="#deliverypolicy">
                  II. Delivery Policy
                </a>
              </li>
              <li className="nav-item mb-2">
                <a className="nav-link text-dark" href="#returnpolicy">
                  III. Return Policy
                </a>
              </li>
              <li className="nav-item mb-2">
                <a className="nav-link text-dark" href="#personal">
                  IV. Personal Information Privacy Policy
                </a>
              </li>
              <li className="nav-item mb-2">
                <a className="nav-link text-dark" href="#warrantypolicy">
                  V. Warranty Policy
                </a>
              </li>
            </ul>
          </aside>

        
          <main className="col-12 col-md-9 col-lg-10 p-4">
          <h1>Policy Information</h1>
          <br />
         
            <Terms_of_Use />
            <Delivery />
            <Return />
            <Person />
            <WarrantyPolicy />
          </main>
        </div>
      </div>
    </section>
  );
}

export default Policy;
