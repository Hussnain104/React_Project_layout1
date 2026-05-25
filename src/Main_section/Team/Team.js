import React from 'react'

export default function Team() {
  return (
    <>
    {/* Pricing Toggle Section */}
<div
  className="c-7 container-fluid"
  style={{
    padding: "100px 70px 30px 70px",
    backgroundColor: "#FAFAFA",
  }}
>
  <div
    className="c-8 border border-1 text-center mb-5 rounded-5"
    style={{ width: "30%", margin: "auto" }}
  >
    <button
      type="button"
      className="btn my-1 rounded-5 px-4 py-3"
      style={{ backgroundColor: "#3E54A3" }}
    >
      <a
        className="text-white"
        href="/for"
        style={{
          fontStyle: "italic",
          fontWeight: "bold",
          textDecoration: "none",
        }}
      >
        FOR INDIVIDUALS
      </a>
    </button>

    <button
      type="button"
      className="btn rounded-5 px-4 py-3"
    >
      <a
        className="text-dark"
        href="/team"
        style={{
          fontStyle: "italic",
          fontWeight: "bold",
          textDecoration: "none",
        }}
      >
        FOR TEAM
      </a>
    </button>
  </div>
</div>

{/* Pricing Cards */}
<div
  className="d3 container-fluid px-3 text-center"
  style={{ backgroundColor: "#FAFAFA" }}
>
  <div className="row row-cols-1 row-cols-md-3 g-4 pb-5 d-flex justify-content-center">

    {/* Monthly Card */}
    <div className="col">

      <div className="card h-100 rounded-4">

        <div className="card-body">

          <h5 className="mb-4 mt-5">Monthly</h5>

          <h5
            className="mb-3"
            style={{
              color: "#C7C7C7",
              fontWeight: "bold",
            }}
          >
            <del>$12/month</del>
          </h5>

          <h2 className="mb-3">$4.80/mo</h2>

          <p style={{ color: "#737373" }}>
            Billed monthly
          </p>

          <div
            className="rounded-2 p-2"
            style={{ backgroundColor: "#F0F3FD" }}
          >
            <span>PK </span>

            <span
              style={{
                fontWeight: "bold",
                fontSize: "20px",
              }}
            >
              Country Discount
            </span>

            <span
              style={{
                color: "#3E54A3",
                fontWeight: "bold",
                fontSize: "20px",
              }}
            >
              {" "}60% off
            </span>

            <mark
              className="rounded-1"
              style={{
                color: "#15803D",
                backgroundColor: "#DCFCE7",
              }}
            >
              Applied
            </mark>
          </div>

          <div className="bg-danger rounded-5 py-2 mt-5">
            <a
              className="text-white"
              href="/learn"
              style={{
                fontStyle: "italic",
                fontSize: "20px",
                fontWeight: "bold",
                textDecoration: "none",
              }}
            >
              LEARN MORE
            </a>
          </div>

          {/* Features */}
          <div className="text-start">
            <i
              className="mt-4 fa-solid fa-circle-check"
              style={{
                color: "rgb(70, 102, 162)",
                fontSize: "20px",
              }}
            ></i>

            <span
              className="ms-3"
              style={{ fontSize: "18px" }}
            >
              Free challenges
            </span>
          </div>
          <div className="text-start">
  <i
    className="mt-4 fa-solid fa-circle-check"
    style={{
      color: "rgb(70, 102, 162)",
      fontSize: "20px",
    }}
  ></i>

  <span
    className="f1 ms-3"
    style={{
      fontSize: "18px",
      fontWeight: "bold",
    }}
  >
    AI-powered solution feedback
  </span>
</div>

<div className="text-start">
  <i
    className="mt-4 fa-solid fa-circle-check"
    style={{
      color: "rgb(70, 102, 162)",
      fontSize: "20px",
    }}
  ></i>

  <span
    className="ms-3"
    style={{
      fontSize: "18px",
      fontWeight: "bold",
    }}
  >
    5 Figma design files/month
  </span>
</div>

<div className="text-start">
  <i
    className="mt-4 fa-solid fa-circle-check"
    style={{
      color: "rgb(70, 102, 162)",
      fontSize: "20px",
    }}
  ></i>

  <span
    className="ms-3"
    style={{
      fontSize: "18px",
      fontWeight: "bold",
    }}
  >
    2 premium challenges/month
  </span>
</div>

<div className="text-start">
  <i
    className="mt-4 fa-solid fa-circle-check"
    style={{
      color: "rgb(70, 102, 162)",
      fontSize: "20px",
    }}
  ></i>

  <span
    className="ms-3"
    style={{
      fontSize: "18px",
    }}
  >
    Private solutions
  </span>
</div>

<div className="text-start">
  <i
    className="mt-4 fa-solid fa-circle-check"
    style={{
      color: "rgb(70, 102, 162)",
      fontSize: "20px",
    }}
  ></i>

  <span
    className="ms-3"
    style={{
      fontSize: "18px",
    }}
  >
    Custom solution domains
  </span>
</div>

<div className="text-start">
  <i
    className="mt-4 fa-solid fa-circle-check"
    style={{
      color: "rgb(70, 102, 162)",
      fontSize: "20px",
    }}
  ></i>

  <span
    className="ms-3"
    style={{
      fontSize: "18px",
    }}
  >
    View challenges solutions early
  </span>
</div>

        </div>
      </div>
    </div>

    {/* Yearly Card */}
    <div className="col">

      <div
        className="card h-100 rounded-4"
        style={{
          borderColor: "#3E54A3",
          borderWidth: "2px",
        }}
      >

        <div>
          <h6
            className="rounded-top-3 py-2 text-white"
            style={{
              fontStyle: "italic",
              backgroundColor: "#3E54A3",
            }}
          >
            BEST VALUE
          </h6>
        </div>

        <div className="card-body">

          <h5 className="mb-4">Yearly</h5>

          <h5
            className="mb-3"
            style={{
              color: "#C7C7C7",
              fontWeight: "bold",
            }}
          >
            <del>$8/month</del>
          </h5>

          <h2 className="mb-3">$3.20/mo</h2>

          <p style={{ color: "#737373" }}>
            $38.40 billed yearly
          </p>

          <div
            className="rounded-2 p-2"
            style={{ backgroundColor: "#F0F3FD" }}
          >
            <span>PK </span>

            <span
              style={{
                fontWeight: "bold",
                fontSize: "20px",
              }}
            >
              Country Discount
            </span>

            <span
              style={{
                color: "#3E54A3",
                fontWeight: "bold",
                fontSize: "20px",
              }}
            >
              {" "}60% off
            </span>

            <mark
              className="rounded-1"
              style={{
                color: "#15803D",
                backgroundColor: "#DCFCE7",
              }}
            >
              Applied
            </mark>
          </div>

          <div className="bg-danger rounded-5 py-2 mt-5">
            <a
              className="text-white"
              href="/learn"
              style={{
                fontStyle: "italic",
                fontSize: "20px",
                fontWeight: "bold",
                textDecoration: "none",
              }}
            >
              LEARN MORE
            </a>
          </div>
          <div className="text-start">
  <i
    className="mt-4 fa-solid fa-circle-check"
    style={{
      color: "rgb(70, 102, 162)",
      fontSize: "20px",
    }}
  ></i>

  <span
    className="ms-3"
    style={{
      fontSize: "18px",
    }}
  >
    Free challenges
  </span>
</div>

<div className="text-start">
  <i
    className="mt-4 fa-solid fa-circle-check"
    style={{
      color: "rgb(70, 102, 162)",
      fontSize: "20px",
    }}
  ></i>

  <span
    className="f1 ms-3"
    style={{
      fontSize: "18px",
      fontWeight: "bold",
    }}
  >
    AI-powered solution feedback
  </span>
</div>

<div className="text-start">
  <i
    className="mt-4 fa-solid fa-circle-check"
    style={{
      color: "rgb(70, 102, 162)",
      fontSize: "20px",
    }}
  ></i>

  <span
    className="ms-3"
    style={{
      fontSize: "18px",
      fontWeight: "bold",
    }}
  >
    Unlimited Figma design files
  </span>
</div>

<div className="text-start">
  <i
    className="mt-4 fa-solid fa-circle-check"
    style={{
      color: "rgb(70, 102, 162)",
      fontSize: "20px",
    }}
  ></i>

  <span
    className="f1 ms-3"
    style={{
      fontSize: "18px",
      fontWeight: "bold",
    }}
  >
    Unlimited premium challenges
  </span>
</div>

<div className="text-start">
  <i
    className="mt-4 fa-solid fa-circle-check"
    style={{
      color: "rgb(70, 102, 162)",
      fontSize: "20px",
    }}
  ></i>

  <span
    className="ms-3"
    style={{
      fontSize: "18px",
    }}
  >
    Private solutions
  </span>
</div>

<div className="text-start">
  <i
    className="mt-4 fa-solid fa-circle-check"
    style={{
      color: "rgb(70, 102, 162)",
      fontSize: "20px",
    }}
  ></i>

  <span
    className="ms-3"
    style={{
      fontSize: "18px",
    }}
  >
    Custom solution domains
  </span>
</div>

<div className="text-start">
  <i
    className="mt-4 fa-solid fa-circle-check"
    style={{
      color: "rgb(70, 102, 162)",
      fontSize: "20px",
    }}
  ></i>

  <span
    className="ms-3"
    style={{
      fontSize: "18px",
    }}
  >
    View challenges solutions early
  </span>
</div>

        </div>
      </div>
    </div>

  </div>
</div>

{/* Engineering Teams */}
<div className="container-fluid">

  <div className="row row-cols-1 g-4">

    <div className="col">

      <div
        className="c-10 card h-100 d-flex flex-row-reverse my-5"
        style={{
          border: "hidden",
          width: "100%",
        }}
      >

        <div>
          <img
            src="http://127.0.0.1:5502/Assests/image/home-teams.webp"
            className="card-img"
            alt="teams"
            style={{ width: "100%" }}
          />
        </div>

        <div className="card-body">

          <h5
            className="card-title mt-3"
            style={{
              color: "#36488F",
              fontStyle: "italic",
              fontWeight: "bold",
            }}
          >
            ENGINEERING TEAMS
          </h5>

          <h3
            className="my-4"
            style={{ fontSize: "40px" }}
          >
            Train junior developers with real projects
          </h3>

          <p
            className="card-text"
            style={{
              fontSize: "25px",
              color: "#737373",
            }}
          >
            Skip theoretical tutorials. Give your junior
            developers 100+ real-world challenges that
            build practical skills faster.
          </p>

          <a
            href="/teams"
            className="btn btn-danger px-5 py-2 rounded-5"
            style={{
              fontWeight: "bold",
              fontStyle: "italic",
            }}
          >
            EXPLORE TEAMS
          </a>

        </div>
      </div>
    </div>
  </div>
</div>

{/* Hiring Teams */}
<div className="container-fluid">

  <div className="row row-cols-1 g-4">

    <div className="col">

      <div
        className="c-10 card h-100 d-flex flex-row"
        style={{
          border: "hidden",
          width: "100%",
        }}
      >

        <div>
          <img
            src="http://127.0.0.1:5502/Assests/image/home-teams.webp"
            className="card-img"
            alt="hiring"
            style={{ width: "100%" }}
          />
        </div>

        <div className="card-body px-5">

          <h5
            className="card-title mt-3"
            style={{
              color: "#36488F",
              fontStyle: "italic",
              fontWeight: "bold",
            }}
          >
            HIRING TEAMS
          </h5>

          <h3
            className="my-4"
            style={{ fontSize: "40px" }}
          >
            Discover junior talent through skills,
            not resumes
          </h3>

          <p
            className="card-text"
            style={{
              fontSize: "25px",
              color: "#737373",
            }}
          >
            See real code and live projects upfront,
            then connect directly with developers
            who've demonstrated the skills you need.
          </p>

          <a
            href="/hiring"
            className="btn btn-danger px-5 py-2 rounded-5"
            style={{
              fontWeight: "bold",
              fontStyle: "italic",
            }}
          >
            EXPLORE HIRING
          </a>

        </div>
      </div>
    </div>
  </div>
</div>
    </>
  )
}
