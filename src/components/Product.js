import 'bootstrap/dist/css/bootstrap.min.css';
import './Product.css';

function Product(props) {
  return (
    <div className="card shadow-sm border-0ded roun-4 overflow-hidden" style={{ width: "16rem" }}>
      <img src={props.image} className="card-img-top" alt={props.name} style={{ height: "200px", objectFit: "cover" }} />
      <div className="card-body text-center">
        <h5 className="card-title fw-semibold">{props.name}</h5>
        <p className="card-text text-danger fw-bold">{props.price?.toLocaleString('vi-VN')} VND</p>

        <p className="card-text text-muted">{props.description}</p>
      

      
      </div>
    </div>
  );
}

export default Product;
