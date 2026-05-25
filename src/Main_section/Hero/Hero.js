import React from "react";

export default function Hero() {
  return (
    <div className="container-fluid">
      <div className="c-1 row d-flex px-5 mt-5 pt-5 mb-5">

        {/* Left Side */}
        <div className="col ps-5">

          <h4
            style={{
              fontStyle: "italic",
              fontSize: "18px",
              fontWeight: "bold",
            }}
          >
            FOR LEARNING
          </h4>

          <p
            className="p-1"
            style={{
              color: "#3E54A3",
              fontWeight: "500",
              fontSize: "45px",
            }}
          >
            Front-end and full-stack coding challenges that build real skills
            and help get you hired
          </p>

          <p
            style={{
              fontSize: "20px",
              color: "#737373",
            }}
          >
            Frontend Mentor provides professional design-to-code challenges
            that mirror real-world development work. Join{" "}
            <mark
              style={{
                color: "#3E54A3",
                backgroundColor: "white",
                fontWeight: "bold",
              }}
            >
              1,152,767
            </mark>{" "}
            developers building portfolio projects that impress employers.
          </p>

          {/* Buttons */}

          <button
            type="button"
            className="btn btn-danger rounded-5 px-4 pt-2 pb-2 me-3"
          >
            <a
              className="text-white"
              href="/start"
              style={{
                fontStyle: "italic",
                fontWeight: "bold",
                textDecoration: "none",
              }}
            >
              START BUILDING FREE{" "}
              <i
                className="fa-brands fa-square-github"
                style={{
                  color: "rgb(234, 234, 235)",
                  fontSize: "25px",
                }}
              ></i>
            </a>
          </button>

          <button
            type="button"
            className="btn btn-outline-secondary px-5 py-2 rounded-5"
            style={{
              borderColor: "#E9E9E9",
            }}
          >
            <a
              className="text-dark"
              href="/browse-challenges"
              style={{
                textDecoration: "none",
                fontStyle: "italic",
                fontWeight: "bold",
              }}
            >
              BROWSE CHALLENGE
            </a>
          </button>
        </div>

        {/* Right Side */}
        <div className="col pe-5 ">
          <img
            className=" rounded-5"
            src="https://media.licdn.com/dms/image/sync/v2/D4D27AQFsX9jHKRA3GQ/articleshare-shrink_1280_800/B4DZlObDGiJcAQ-/0/1757957337985?e=2147483647&v=beta&t=sxDqowyPc8AYb43v2hDq2Cc-aIbWLtTkhCS25e0-q0M"
            alt="hero"
            style={{
              width: "100%",
              height: "100%",
            }}
          />
        </div>
      </div>
    </div>
  );
}