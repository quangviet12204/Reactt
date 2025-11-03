import "bootstrap/dist/css/bootstrap.min.css";
import { useLocation, useNavigate } from "react-router-dom";
import Product from "./Product";
import ProductData from "../data/product_data.json";
import { useMemo } from "react";

function ProductList() {
  const location = useLocation();// Lấy thông tin URL hiện tại
  const navigate = useNavigate();// Dùng để chuyển hướng khong load lại trang

  //  Lấy tham số từ URL
  const queryParams = new URLSearchParams(location.search);
  const brand = queryParams.get("brand");// Lấy tham số 
  const model = queryParams.get("model");

  //  Lọc sản phẩm
  const filteredProducts = useMemo(() => {
    return ProductData.filter((p) => {
      const fullName = `${p.brand} ${p.model}`.toLowerCase();
      if (model) return fullName.includes(model.toLowerCase());
      if (brand) return p.brand?.toLowerCase().includes(brand.toLowerCase());
      return true;
    });
  }, [brand, model]);

  //  Click thương hiệu — click 2 lần để reset
  const handleBrandClick = (b) => {
    if (brand?.toLowerCase() === b.toLowerCase()) {
      // Nếu bấm lại cùng brand → reset tại route hiện tại
      navigate(location.pathname); //click 2 lần reset, không đổi trang
    } else {
      navigate(`${location.pathname}?brand=${b}`); //click 1 lần chuyển trang với brand tương ứng
    }
    window.scrollTo({ top: 0, behavior: "smooth" });

  };

  const brands = ["iPhone", "Samsung", "ASUS ROG", "Xiaomi", "Oppo", "Realme", "Vivo"];

  return (
    <section className="terms-of-use">
      <div className="container mt-5 mb-5">
        <div className="row">
          {/* SIDEBAR */}
          <aside className="col-12 col-md-3 col-lg-2 bg-light p-3 border-end policy-sidebar">
            <h5 className="mb-4">Store</h5>
            <ul className="nav flex-column">
              {brands.map((b) => (
                <li key={b} className="nav-item mb-2">
                  <button
                    className={`nav-link text-dark btn w-100 text-start ${
                      brand?.toLowerCase() === b.toLowerCase()
                        ? "fw-bold text-primary"
                        : ""
                    }`}
                    onClick={() => handleBrandClick(b)}
                  >
                    {b}
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          {/* MAIN */}
          <main className="col-12 col-md-9 col-lg-10 p-4">
            <h1 className="text-center mb-4">
              {brand
                ? `Sản phẩm thuộc hãng ${brand.toUpperCase()}`
                : model
                ? `Kết quả cho "${model}"`
                : "Tất cả sản phẩm"}
            </h1>

            <div className="row g-4">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="col-6 col-md-4 col-lg-3 d-flex justify-content-center"
                  >
                    <Product
                      image={product.image}
                      name={`${product.brand} ${product.model}`}
                      price={product.price}
                      description={product.description}
                    />
                  </div>
                ))
              ) : (
                <p className="text-center text-muted">
                  Không tìm thấy sản phẩm phù hợp.
                </p>
              )}
            </div>
          </main>
        </div>
      </div>
    </section>
  );
}

export default ProductList;
