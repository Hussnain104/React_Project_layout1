import React from 'react'

export default function Joining() {
  return (
    <div className="container-fluid mb-5">
  <section>
    <div
      className="pb-5 row row-cols-1 row-cols-md-10 g-4 rounded-5"
      style={{ backgroundColor: "#F3F4F6" }}
    >
      <div className="col" style={{ backgroundColor: "#F3F4F6" }}>
        <div
          className="c-9 card h-100 d-flex flex-row text-center"
          style={{
            backgroundColor: "#F3F4F6",
            border: "hidden",
            width: "100%",
          }}
        >
          <div className="card-body px-5 pt-5">
            <h3
              className="my-4 mt-5 px-5 mx-5"
              style={{ fontSize: "40px" }}
            >
              Join 1,153,313 people building portfolio-worthy projects
            </h3>

            <p
              className="card-text px-5 mx-5 mb-5"
              style={{
                fontSize: "25px",
                color: "#737373",
              }}
            >
              Our highly supportive, positive community is here to help you
              improve your skills. We all try to help each other out wherever
              possible. We’d love to welcome you to our community!
            </p>

            <a
              className="btn btn-danger text-white border rounded-5 px-4"
              href="/login"
              style={{
                fontStyle: "italic",
                fontWeight: "bold",
              }}
            >
              LOGIN WITH GITHUB{" "}
              <i
                className="fa-brands fa-square-github"
                style={{
                  color: "rgb(216, 216, 227)",
                  fontSize: "26px",
                }}
              ></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</div>
  )
}
