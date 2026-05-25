import React from 'react'

export default function Work() {
  return (
    <div className="w-1 container-fluid px-4 rounded-4">
  
  <div className="works">

    <h2 className="ms-5 mb-5">How it Works</h2>

    <div className="c-4 d-flex ms-5">

      {/* Left Side */}
      <div>

        {/* Step 1 */}
        <div
          id="choose-Challenge"
          className="cho choose d-flex border border-1 rounded-4 pe-5 ps-3 pt-4 text-center my-3"
        >
          <div
            className="fa-stack"
            style={{ fontSize: "20px" }}
          >
            <i
              className="fa-solid fa-circle fa-stack-2x"
              style={{ color: "#17a2b8" }}
            ></i>

            <strong
              className="fa-stack-1x"
              style={{ color: "white" }}
            >
              1
            </strong>
          </div>

          <div className="ms-3">
            Choose your challenge
          </div>
        </div>

        {/* Step 2 */}
        <div
          className="cho choose d-flex border border-1 rounded-4 pe-5 ps-3 pt-4 text-center my-3"
        >
          <div
            className="fa-stack"
            style={{ fontSize: "20px" }}
          >
            <i
              className="fa-solid fa-circle fa-stack-2x"
              style={{ color: "#17a2b8" }}
            ></i>

            <strong
              className="fa-stack-1x"
              style={{ color: "white" }}
            >
              2
            </strong>
          </div>

          <div
            id="code-design"
            className="ms-3"
          >
            Code a design
          </div>
        </div>

        {/* Step 3 */}
        <div
          className="cho choose d-flex border border-1 rounded-4 pe-5 ps-3 pt-4 text-center my-3"
        >
          <div
            className="fa-stack"
            style={{ fontSize: "20px" }}
          >
            <i
              className="fa-solid fa-circle fa-stack-2x"
              style={{ color: "#17a2b8" }}
            ></i>

            <strong
              className="fa-stack-1x"
              style={{ color: "white" }}
            >
              3
            </strong>
          </div>

          <div
            id="submit-improve"
            className="ms-3"
          >
            Submit and improve
          </div>
        </div>

        {/* Step 4 */}
        <div
          className="cho choose d-flex border border-1 rounded-4 pe-5 ps-3 pt-4 text-center my-3"
        >
          <div
            className="fa-stack"
            style={{ fontSize: "20px" }}
          >
            <i
              className="fa-solid fa-circle fa-stack-2x"
              style={{ color: "#17a2b8" }}
            ></i>

            <strong
              className="fa-stack-1x"
              style={{ color: "white" }}
            >
              4
            </strong>
          </div>

          <div
            id="help-others-grow"
            className="ms-3"
          >
            Help others grow
          </div>
        </div>

      </div>

      {/* Right Side */}
      <div
        id="output"
        className="ms-5 pt-3 rounded-4"
        style={{
          width: "50%",
          height: "100%",
        }}
      >
        <img
        className=" rounded-5"
          src="https://media.istockphoto.com/id/2027690301/vector/backend-development-coding-and-programming-it-specialist-sit-and-write-code-on-a-laptop-for.jpg?s=612x612&w=0&k=20&c=XFAq03A3tCnwvoKzT4mS3oBxlCiKJg1C5JaJVRmbH6I="
          alt="How it works"
          style={{
            width: "100%",
            height: "100%",
          }}
        />
      </div>

    </div>
  </div>
</div>
  )
}
