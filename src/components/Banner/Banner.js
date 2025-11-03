import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './Banner.css';
import banner2 from '../../imag/iphonebanner.jpg';
import banner3 from '../../imag/rogphonebanner.jpg';
import { Link } from "react-router-dom";

function BannerSection() {
  return (
    <div className="banner-wrapper">
      {/* 📱 MENU BÊN TRÁI */}
      <div className="side-menu">
        {/* iPhone */}
        <div className="menu-item dropdown">
          <Link to="/product?brand=iphone" className="dropdown-toggle d-block text-decoration-none">
            iPhone
          </Link>
          <ul className="dropdown-menu">
            <li><Link className="dropdown-item" to="/product?model=iPhone">iPhone 17</Link></li>
            <li><Link className="dropdown-item" to="/product?model=iPhone">iPhone 17 Pro Max</Link></li>
            <li><Link className="dropdown-item" to="/product?model=iPhone">iPhone 16 Pro</Link></li>
            <li><Link className="dropdown-item" to="/product?model=iPhone">iPhone 15 Pro Max</Link></li>
          </ul>
        </div>

        {/* Samsung */}
        <div className="menu-item dropdown">
          <Link to="/product?brand=samsung" className="dropdown-toggle d-block text-decoration-none">
            Samsung
          </Link>
          <ul className="dropdown-menu">
            <li><Link className="dropdown-item" to="/product?model=galaxyzfold7">Galaxy Z Fold7</Link></li>
            <li><Link className="dropdown-item" to="/product?model=galaxyzflip6">Galaxy Z Flip6</Link></li>
            <li><Link className="dropdown-item" to="/product?model=Galaxy ">Galaxy S25 Ultra</Link></li>
            <li><Link className="dropdown-item" to="/product?model=Galaxy">Galaxy S24 </Link></li>
          </ul>
        </div>

        {/* ROG */}
        <div className="menu-item dropdown">
          <Link to="/product?brand=rog" className="dropdown-toggle d-block text-decoration-none">
            ROG Phone
          </Link>
          <ul className="dropdown-menu">
            <li><Link className="dropdown-item" to="/product?model=ROG Phone">ROG Phone 8</Link></li>
            <li><Link className="dropdown-item" to="/product?model=ROG Phone">ROG Phone 7 Ultimate</Link></li>
            <li><Link className="dropdown-item" to="/product?model=ROG Phone">ROG Phone 6 Batman</Link></li>
          </ul>
        </div>
        {/* Xiaomi */}
        <div className="menu-item dropdown">
          <Link to="/product?brand=xiaomi" className="dropdown-toggle d-block text-decoration-none">
            Xiaomi
          </Link>
          <ul className="dropdown-menu">
            <li><Link className="dropdown-item" to="/product?model=Xiaomi 14">Xiaomi 14 Ultra</Link></li>
            <li><Link className="dropdown-item" to="/product?model=Xiaomi 14">Xiaomi 14</Link></li>
          </ul>
        </div>
        {/* Oppo */}
        <div className="menu-item dropdown">
          <Link to="/product?brand=oppo" className="dropdown-toggle d-block text-decoration-none">
            Oppo
          </Link>
          <ul className="dropdown-menu">
            <li><Link className="dropdown-item" to="/product?model=OPPO">Oppo Find X6 Pro</Link></li>
            <li><Link className="dropdown-item" to="/product?model=OPPO">Oppo Reno9</Link></li>
            <li><Link className="dropdown-item" to="/product?model=OPPO">Oppo A78</Link></li>
          </ul>
        </div>
        {/* Realme */}
        <div className="menu-item dropdown">
          <Link to="/product?brand=realme" className="dropdown-toggle d-block text-decoration-none">
            Realme
          </Link>
          <ul className="dropdown-menu">
            <li><Link className="dropdown-item" to="/product?model=Realme">Realme 13 Pro+</Link></li>
            <li><Link className="dropdown-item" to="/product?model=Realme">Realme 13</Link></li>
            <li><Link className="dropdown-item" to="/product?model=Realme">Realme 12 Pop+</Link></li>
          </ul>
        </div>
        {/* Vivo */}
        <div className="menu-item dropdown">
          <Link to="/product?brand=vivo" className="dropdown-toggle d-block text-decoration-none">
            Vivo
          </Link>
          <ul className="dropdown-menu">
            <li><Link className="dropdown-item" to="/product?model=Vivo X100 Pro+">Vivo X100 Pro+</Link></li>
            <li><Link className="dropdown-item" to="/product?model=Vivo V27e">Vivo V27e</Link></li>
            <li><Link className="dropdown-item" to="/product?model=Vivo Y35s">Vivo Y35s</Link></li>
          </ul>
        </div>
      </div>

      {/* 🎞️ BANNER CHÍNH */}
      <div className="banner-container">
        <div id="mainBanner" className="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="3000">
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img
                src="https://baotuyenquang.com.vn/file/4028eaa4679b32c401679c0c74382a7e/102025/image001_20251011121620.jpg"
                className="banner-image"
                alt="Main Banner"
              />
            </div>
            <div className="carousel-item">
              <img src={banner2} className="banner-image" alt="iPhone Banner" />
            </div>
            <div className="carousel-item">
              <img src={banner3} className="banner-image" alt="ROG Banner" />
            </div>
          </div>

          <button className="carousel-control-prev" type="button" data-bs-target="#mainBanner" data-bs-slide="prev" aria-label="Previous banner">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#mainBanner" data-bs-slide="next" aria-label="Next banner">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
          </button>
        </div>

        {/* 3 Ô NHỎ */}
        <div className="container mt-4">
          <div className="row g-3">
            <div className="col-md-4 col-12">
              <div className="p-4 bg-light border rounded text-center shadow-sm hover-card">
                <h5 className="fw-bold text-primary">Galaxy S25 FE</h5>
                <p className="mb-1">Ưu đãi chỉ từ <strong>14.39 triệu</strong></p>
                <p className="text-muted">Tặng Google AI Pro</p>
              </div>
            </div>
            <div className="col-md-4 col-12">
              <div className="p-4 bg-dark text-white border rounded text-center shadow-sm hover-card">
                <h5 className="fw-bold">iPhone</h5>
                <p className="mb-1">Hiệu năng AI tiên tiến</p>
                <p className="text-secondary">Thay đổi cách bạn làm việc</p>
              </div>
            </div>
            <div className="col-md-4 col-12">
              <div className="p-4 bg-danger text-white border rounded text-center shadow-sm hover-card">
                <h5 className="fw-bold">ROG Phone</h5>
                <p className="mb-1">Giảm thêm 5 triệu + Free Ship</p>
                <p className="text-light">Trợ giá lên đến 4 triệu</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ℹ️ THÔNG TIN BÊN PHẢI */}
      <div className="side-info">
        <div className="info-item mb-2 p-3 bg-white border rounded shadow-sm text-center">
          <h6 className="fw-bold text-success">Hotline: 1800 1234</h6>
          <p className="mb-0">Hỗ trợ mua hàng và tư vấn sản phẩm</p>
        </div>

        <div className="info-item p-3 bg-white border rounded shadow-sm text-center">
          <h6 className="fw-bold text-info">Ưu đãi cho HSSV</h6>
          <p className="mb-0">Tựu trường lên cấp - <b>Máy mới lên đời</b></p>
          <p className="mb-0">iPhone 17 - <b>Giảm giá 1 triệu đồng</b></p>
        </div>

        <div className="info-item my-2 p-3 bg-white border rounded shadow text-center">
          <h6 className="fw-bold text-danger">Thu cũ lên đời giá hời</h6>
          <p className="mb-0">iPhone trợ giá đến 5 triệu</p>
          <p className="mb-0">Samsung trợ giá đến 4 triệu</p>
          <p className="mb-0">ROG trợ giá đến 3 triệu</p>
        </div>

        <div className="info-item p-3 bg-white border rounded shadow text-center">
          <h6 className="fw-bold text-warning">Giao hàng nhanh</h6>
          <p className="mb-0">Miễn phí vận chuyển cho đơn hàng trên 2 triệu</p>
        </div>
      </div>
    </div>
  );
}

export default BannerSection;
