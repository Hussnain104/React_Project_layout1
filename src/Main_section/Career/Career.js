import React from 'react'

export default function Career() {
  return (
   <>
   {/* PRO Section */}
<div className="d1 container-fluid px-5 py-5">

  <div className="c-6 d-flex flex-column justify-content-center px-5 py-5 text-center">

    <div className="mx-5 mt-5">

      <h1 className="mx-5">
        Fast-track your developer
      </h1>

      <h1>
        career with{" "}
        <mark
          className="rounded-3"
          style={{
            backgroundColor: "#36488F",
            color: "white",
          }}
        >
          PRO
        </mark>
      </h1>

    </div>

    <div className="px-5 mt-4">

      <p
        className="mx-5 px-5"
        style={{
          fontSize: "22px",
          color: "#737373",
        }}
      >
        Get AI-powered feedback on every solution,
        build portfolio-worthy projects, and master
        professional workflows with complete Figma
        files—everything you need to level up faster.
      </p>

    </div>

  </div>
</div>

{/* Cards Section */}
<div
  className="d2 container-fluid px-5"
  style={{ backgroundColor: "#FAFAFA" }}
>

  <div className="row row-cols-1 row-cols-md-3 g-4 pb-5">

    {/* Card 1 */}
    <div className="col">

      <div className="card h-100 px-2 pt-4">

        <div className="card-body">

          <mark
            className="rounded-3 p-3 mb-5"
            style={{
              backgroundColor: "#E3E9FB",
              fontSize: "30px",
            }}
          >
            <i
              className="fa-regular fa-comment"
              style={{
                color: "rgb(70, 102, 162)",
              }}
            ></i>
          </mark>

          <h4 className="card-title mt-5">
            Level up faster with AI-powered feedback
          </h4>

          <p
            className="card-text mt-4"
            style={{
              color: "#737373",
              fontSize: "17px",
            }}
          >
            Our AI-enhanced reports spot up to 3x more
            improvement opportunities on every submission,
            giving you personalized insights that help
            you level up faster.
          </p>

        </div>
      </div>
    </div>

    {/* Card 2 */}
    <div className="col">

      <div className="card h-100 px-2 pt-4">

        <div className="card-body">

          <mark
            className="rounded-3 p-3 mb-5"
            style={{
              backgroundColor: "#E3E9FB",
              fontSize: "30px",
            }}
          >
            <i
              className="fa-solid fa-briefcase"
              style={{
                color: "rgb(70, 102, 162)",
              }}
            ></i>
          </mark>

          <h4 className="card-title mt-5">
            Build portfolio projects that get you hired
          </h4>

          <p
            className="card-text mt-4"
            style={{
              color: "#737373",
              fontSize: "17px",
            }}
          >
            Create multi-page websites, interactive dashboards,
            and full-stack applications with premium challenges
            that make your portfolio stand out to employers.
          </p>

        </div>
      </div>
    </div>

    {/* Card 3 */}
    <div className="col">

      <div className="card h-100 px-2 pt-4 mb-3">

        <div className="card-body">

          <mark
            className="rounded-3 p-3 mb-5"
            style={{
              backgroundColor: "#E3E9FB",
              fontSize: "30px",
            }}
          >
            <i
              className="fa-solid fa-code"
              style={{
                color: "rgb(70, 102, 162)",
              }}
            ></i>
          </mark>

          <h4 className="card-title mt-5">
            Master the design-to-code workflow pros use
          </h4>

          <p
            className="card-text mt-4"
            style={{
              color: "#737373",
              fontSize: "17px",
            }}
          >
            Learn to translate Figma designs into
            pixel-perfect code using the same detailed
            specs and professional workflow that developers
            use in real teams.
          </p>

        </div>
      </div>
    </div>

  </div>
</div>
   </>
  )
}
