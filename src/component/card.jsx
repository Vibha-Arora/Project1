import React from "react";
import "../assets/Style.css";

function Card(props) {
  return (
    <div className="card">
      <div className="product-image">
        <img
          src={props.imageUrl}
          alt={props.productname}
        />
      </div>

      <p className="productname">
        {props.productname}
      </p>

      <div className="rating">
        ⭐⭐⭐⭐☆
        <span>{props.review}</span>
      </div>

      <div className="price">
        ₹{props.price}
      </div>

      <p className="deliverdate">
        Get it by <b>{props.deliverydate}</b>
      </p>

      <p className="free">
        FREE Delivery by Amazon
      </p>
    </div>
  );
}

export default Card;