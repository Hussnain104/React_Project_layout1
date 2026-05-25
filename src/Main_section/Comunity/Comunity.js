import React from 'react'

export default function Comunity() {
  return (
    <>
    <div
  className="c-11 container-fluid mt-5 px-5 py-5 rounded-5 mb-5"
  style={{ backgroundColor: "#F3F4F6" }}
>

  {/* Heading */}
  <div className="l1 d-flex justify-content-between mt-5">

    <div>
      <h1 className="mt-5">
        A little ❤️ from our community
      </h1>
    </div>

    <div>
      <div className="mt-5">

        <i
          className="fa-solid fa-circle-arrow-left"
          style={{
            color: "rgb(70, 102, 162)",
            fontSize: "60px",
            marginRight: "10px",
          }}
        ></i>

        <i
          className="fa-solid fa-circle-arrow-right"
          style={{
            color: "rgb(70, 102, 162)",
            fontSize: "60px",
          }}
        ></i>

      </div>
    </div>

  </div>

  {/* Cards */}
  <div className="row row-cols-1 row-cols-md-3 g-4 mt-5">

    {/* Card 1 */}
    <div className="col">

      <div className="c-12 card h-100 px-3 pt-4 rounded-4">

        <div className="card-body pb-5">

          <p
            className="card-text"
            style={{
              color: "#6c6868",
              fontSize: "18px",
            }}
          >
            Frontend Mentor eliminated the hurdle
            of sourcing designs, letting me focus
            on development. Their professional
            projects challenge me to create
            complex websites and improve my skills.
          </p>

        </div>

        <div className="px-3 pt-3 d-flex">

          <div>
            <img
              className="rounded-5"
              src="http://127.0.0.1:5502/Assests/image/home-avatar-alfie.webp"
              alt="Alfie"
              style={{
                width: "50px",
                height: "50px",
                marginRight: "10px",
              }}
            />
          </div>

          <div>
            <h6
              style={{
                fontWeight: "bold",
                color: "#36488F",
              }}
            >
              Alfie
            </h6>

            <p style={{ fontSize: "13px" }}>
              @alfiemitchell123
            </p>
          </div>

        </div>
      </div>
    </div>

    {/* Card 2 */}
    <div className="col">

      <div className="c-12 card h-100 px-3 pt-4 rounded-4">

        <div className="card-body pb-5">

          <p
            className="card-text"
            style={{
              color: "#6c6868",
              fontSize: "18px",
            }}
          >
            Frontend Mentor transformed me from a
            beginner to a professional developer.
            It helped me build responsive and
            accessible websites with confidence.
          </p>

        </div>

        <div className="px-3 pt-3 d-flex">

          <div>
            <img
              className="rounded-5"
              src="http://127.0.0.1:5502/Assests/image/home-avatar-hikmah.webp"
              alt="Hikmah"
              style={{
                width: "50px",
                height: "50px",
                marginRight: "10px",
              }}
            />
          </div>

          <div>
            <h6
              style={{
                fontWeight: "bold",
                color: "#36488F",
              }}
            >
              Hikmah
            </h6>

            <p style={{ fontSize: "13px" }}>
              @Hikmahx
            </p>
          </div>

        </div>
      </div>
    </div>

    {/* Card 3 */}
    <div className="col">

      <div className="c-12 card h-100 px-3 pt-4 rounded-4">

        <div className="card-body pb-5">

          <p
            className="card-text"
            style={{
              color: "#6c6868",
              fontSize: "18px",
            }}
          >
            Frontend Mentor helped me improve my
            layout building and JavaScript skills.
            Working with APIs and DOM manipulation
            greatly increased my knowledge.
          </p>

        </div>

        <div className="px-3 pt-3 d-flex">

          <div>
            <img
              className="rounded-5"
              src="http://127.0.0.1:5502/Assests/image/home-avatar-nuel.webp"
              alt="Nuel"
              style={{
                width: "50px",
                height: "50px",
                marginRight: "10px",
              }}
            />
          </div>

          <div>
            <h6
              style={{
                fontWeight: "bold",
                color: "#36488F",
              }}
            >
              Nuel
            </h6>

            <p style={{ fontSize: "13px" }}>
              @ijklmopffsr
            </p>
          </div>

        </div>
      </div>
    </div>

  </div>

</div>
    </>
  )
}
