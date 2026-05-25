import React from 'react'

export default function Employ() {
  return (
    <div className="c-2 container-fluid px-5 d-flex mb-4">

  {/* Card 1 */}
  <div
    className="custom-div px-5 pt-4 pb-2 border mx-5 rounded-4"
    style={{
      boxShadow: "0px 0px 1px #737373",
      borderColor: "#E9E9E9",
    }}
  >
    <div>
      <p style={{ fontWeight: "500" }}>
        "I highly recommend Frontend Mentor. Skip the search for
        project ideas and dive into ready-made challenges that help
        you level up as a developer."
      </p>
    </div>

    <div className="pt-3 d-flex">
      <div>
        <img
          className="rounded-5"
          src="http://127.0.0.1:5502/Assests/image/190805150147-kevin-powell-hedshot.jpg"
          alt="Kevin Powell"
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
          Kevin Powell
        </h6>

        <p style={{ fontSize: "13px" }}>
          Web Developer & YouTuber
        </p>
      </div>
    </div>
  </div>

  {/* Card 2 */}
  <div
    className="custom-div px-5 pt-4 pb-2 border me-5 rounded-4"
    style={{
      borderColor: "#E9E9E9",
      boxShadow: "0px 0px 1px #737373",
    }}
  >
    <div>
      <p style={{ fontWeight: "500" }}>
        "Frontend Mentor is a win-win. You can sharpen your skills
        building websites and add finished projects to your portfolio
        to help land a job!"
      </p>
    </div>

    <div className="pt-3 d-flex">
      <div>
        <img
          className="rounded-5"
          src="http://127.0.0.1:5502/Assests/image/OIP.webp"
          alt="Jessica Chan"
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
          Jessica Chan
        </h6>

        <p style={{ fontSize: "13px" }}>
          Web Developer & YouTuber
        </p>
      </div>
    </div>
  </div>

</div>
  )
}
