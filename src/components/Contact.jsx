import React from 'react';
import '../assets/style/style.css';
import {Link} from 'react-router-dom';  
function Contact() {
  return (

     <><nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        <Link className="navbar-brand fw-bold" to="/">
          LUMIERE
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
    </nav><div className="container py-5">

        <div className="text-center mb-5">
          <p className="text-warning fw-bold">
            CONTACT US
          </p>

          <h1 className="display-4 fw-bold">
            Get In Touch
          </h1>

          <p className="text-muted">
            We would love to hear from you.
          </p>
        </div>

        <div className="row g-5">


          <div className="col-lg-5">

            <h2>Let's Talk Fragrance.</h2>

            <p className="text-muted mt-3">
              Have a question about our perfumes?
              Our team is here to help you find the
              perfect fragrance.
            </p>

            <div className="mt-4">

              <h5>📍 Location</h5>
              <p>Coimbatore, Tamil Nadu</p>

              <h5>📞 Phone</h5>
              <p>+91 8765432160</p>

              <h5>✉️ Email</h5>
              <p>hello@lumiere.com</p>

            </div>

          </div>


          <div className="col-lg-7">

            <form className="card border-0 shadow-sm p-4">

              <div className="mb-3">
                <label className="form-label">
                  Your Name
                </label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter your name" />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Email
                </label>

                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email" />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Subject
                </label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter subject" />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Message
                </label>

                <textarea
                  className="form-control"
                  rows="5"
                  placeholder="Write your message"
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn btn-dark w-100"
              >
                SEND MESSAGE
              </button>

            </form>

          </div>

        </div>
      </div></>
  );
}

export default Contact;