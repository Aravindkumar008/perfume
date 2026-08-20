import React from 'react';
import '../assets/style/style.css';
import {Link} from 'react-router-dom';
import m1 from "../assets/Image/m1.jpg";
import p1 from "../assets/Image/p1.jpg";
import p2 from "../assets/Image/p2.jpg";
import p3 from "../assets/Image/p3.jpg";
import p4 from "../assets/Image/p4.jpg";
import v1 from "../assets/Image/v1.jpg";
function Perfume() {

  
  const perfumes = [
    {
      name: "Velvet Rose",
      type: "Floral",
      price: "₹2,499",
      image: v1
    },
    {
      name: "Midnight Oud",
      type: "Woody",
      price: "₹3,499",
      image: m1
    },
    {
      name: "Golden Mist",
      type: "Luxury",
      price: "₹2,999",
      image: p1
    },
    {
      name: "Ocean Blue",
      type: "Fresh",
      price: "₹2,199",
      image: p2
    },
    {
      name: "Royal Amber",
      type: "Oriental",
      price: "₹3,799",
      image: p3
    },
    {
      name: "Pure Elegance",
      type: "Floral",
      price: "₹2,799",
      image: p4
    }
  ];

  return (

    
    <div className="container py-5">

      <div className="text-center mb-5">
        <p className="text-warning fw-bold">
          OUR COLLECTION
        </p>

        <h1 className="display-4 fw-bold">
          Luxury Perfumes
        </h1>

        <p className="text-muted">
          Discover your perfect signature fragrance.
        </p>
      </div>

      <div className="row g-4">

        {perfumes.map((perfume, index) => (
          <div className="col-lg-4 col-md-6" key={index}>

            <div className="card h-100 border-0 shadow-sm">

              <img
                src={perfume.image}
                className="card-img-top"
                alt={perfume.name}
                style={{ height: "350px", objectFit: "cover" }}
              />

              <div className="card-body text-center">

                <small className="text-warning">
                  {perfume.type}
                </small>

                <h3 className="card-title mt-2">
                  {perfume.name}
                </h3>

                <h5 className="mb-3">
                  {perfume.price}
                </h5>

                <button className="btn btn-dark px-4">
                  ORDER NOW
                </button>

              </div>

            </div>

          </div>
        ))}

      </div>
    </div>
  );
}

export default Perfume;