import React from 'react';
import '../assets/style/style.css';
import {Link} from 'react-router-dom';
import v1 from "../assets/Image/v1.jpg";

function Home() {
  return (
    <>
      
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">

          <Link className="navbar-brand fw-bold" to="/">
            LUMIÈRE
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarMenu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarMenu">
            <ul className="navbar-nav ms-auto">

              <li className="nav-item">
                <Link className="nav-link active" to="/">
                  Home
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/perfume">
                  Perfumes
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/contact">
                  Contact
                </Link>
              </li>

            </ul>
          </div>

        </div>
      </nav>

      
      <section className="hero">
        <div className="container">
          <div className="row align-items-center min-vh-100">

            <div className="col-lg-6">
              <p className="text-uppercase text-warning fw-bold">
                The Art Of Fragrance
              </p>

              <h1 className="display-2 fw-bold">
                FIND YOUR
                <br />
                SIGNATURE SCENT
              </h1>

              <p className="lead mt-4">
                Discover luxurious perfumes crafted to express
                your personality and make every moment unforgettable.
              </p>

              <Link
                to="/perfume"
                className="btn btn-dark btn-lg mt-3 px-4"
              >
                Shop Collection
              </Link>
            </div>

            <div className="col-lg-6 text-center">
              <div className="perfume-image">
                <img
                  src={v1}
                  alt="Luxury Perfume"
                  className="img-fluid"
                />
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default Home;