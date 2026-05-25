import React from 'react'

export default function Featured() {
  return (
    <div className="container-fluid my-5">

  <h4
    className="text-center mb-4"
    style={{
      fontSize: "18px",
      fontWeight: "bold",
    }}
  >
    AS FEATURED ON...
  </h4>

  <div className="c-3 d-flex gap-5 justify-content-center">

    {/* Card 1 */}
    <div
      className="card mb-3 py-3 px-4 rounded-4"
      style={{ width: "18rem" }}
    >
      <div className="card-body d-flex">
        <i
          className="icon fa-solid fa-asterisk"
          style={{ color: "rgb(117, 105, 94)" }}
        ></i>

        <h5
          className="card-title text-center mt-2"
          style={{ fontSize: "24px" }}
        >
          CSS TRICKS
        </h5>
      </div>
    </div>

    {/* Card 2 */}
    <div
      className="div-1 card text-center mb-3 py-3 ms-5 rounded-4"
      style={{ width: "18rem" }}
    >
      <div className="card-body d-flex">
        <i
          className="fa-brands fa-stack-overflow"
          style={{
            color: "#F47C20",
            fontSize: "50px",
          }}
        ></i>

        <h5
          className="card-title mt-2"
          style={{ fontSize: "24px" }}
        >
          stack{" "}
          <mark
            className="bg-white text-dark"
            style={{ fontWeight: "bold" }}
          >
            overflow
          </mark>
        </h5>
      </div>
    </div>

    {/* Card 3 */}
    <div
      className="div-1 card text-center mb-3 py-3 ms-5 rounded-4"
      style={{ width: "18rem" }}
    >
      <div className="card-body d-flex ms-2">
        <i
          className="fa-solid fa-square-parking"
          style={{
            color: "#DA552F",
            fontSize: "50px",
          }}
        ></i>

        <h5
          className="card-title mt-2"
          style={{
            color: "#DA552F",
            fontSize: "24px",
          }}
        >
          Product Hunt
        </h5>
      </div>
    </div>

  </div>
</div>
  )
}
