import React from 'react'

export default function Developer() {
  return (
   <>
   {/* Heading Section */}
<div
  className="h-3 container-fluid text-center"
  style={{
    marginTop: "100px",
    marginBottom: "100px",
  }}
>
  <h2
    className="h-2"
    style={{ fontSize: "45px" }}
  >
    Why developers choose
  </h2>

  <h2
    className="h-2"
    style={{ fontSize: "45px" }}
  >
    Frontend Mentor
  </h2>
</div>

{/* Section 1 */}
<div className="c1 container-fluid px-4">

  <div className="c-5 d-flex">

    <div>
      <div
        className="div-3 ps-3 pe-5"
        style={{
          display: "flex",
          flexDirection: "column",
          marginTop: "180px",
        }}
      >
        <div>
          <h3>Move beyond passive learning</h3>
        </div>

        <div className="mt-4">
          <p
            style={{
              fontSize: "20px",
              fontWeight: "400",
              color: "#737373",
            }}
          >
            Stop watching and start creating. Build
            professional-quality projects that develop genuine
            coding skills through hands-on practice.
          </p>
        </div>
      </div>
    </div>

    <div
      className="p-4"
      style={{ width: "100%" }}
    >
      <img
        src="http://127.0.0.1:5502/Assests/image/home-why-1.webp"
        alt="Learning"
        style={{
          width: "100%",
          height: "100%",
        }}
      />
    </div>

  </div>
</div>

{/* Section 2 */}
<div className="c1 container-fluid px-4 mt-3">

  <div className="c-5 d-flex flex-row-reverse">

    <div>
      <div
        className="div-3 ps-3 pe-5"
        style={{
          display: "flex",
          flexDirection: "column",
          marginTop: "180px",
        }}
      >
        <div>
          <h3>Create a portfolio that gets you hired</h3>
        </div>

        <div className="mt-4">
          <p
            style={{
              fontSize: "20px",
              fontWeight: "400",
              color: "#737373",
            }}
          >
            Stop watching and start creating. Build
            professional-quality projects that develop genuine
            coding skills through hands-on practice.
          </p>
        </div>
      </div>
    </div>

    <div
      className="p-4"
      style={{ width: "100%" }}
    >
      <img
        src="http://127.0.0.1:5502/Assests/image/home-why-2.webp"
        alt="Portfolio"
        style={{
          width: "100%",
          height: "100%",
        }}
      />
    </div>

  </div>
</div>

{/* Section 3 */}
<div className="c1 container-fluid px-4 mt-3">

  <div className="c-5 d-flex">

    <div>
      <div
        className="div-3 ps-3 pe-5"
        style={{
          display: "flex",
          flexDirection: "column",
          marginTop: "180px",
        }}
      >
        <div className="me-5">
          <h3>
            Master AI-powered development workflows
          </h3>
        </div>

        <div className="mt-4">
          <p
            style={{
              fontSize: "17px",
              fontWeight: "400",
              color: "#737373",
            }}
          >
            Practice with AI tools that 76% of developers use
            daily. Learn to work effectively with Cursor,
            GitHub Copilot, ChatGPT, and other assistants while
            maintaining code quality and problem-solving skills.
          </p>
        </div>
      </div>
    </div>

    <div
      className="p-4"
      style={{ width: "100%" }}
    >
      <img
        src="http://127.0.0.1:5502/Assests/image/home-why-3.webp"
        alt="AI Workflow"
        style={{
          width: "100%",
          height: "100%",
        }}
      />
    </div>

  </div>
</div>

{/* Section 4 */}
<div className="c1 container-fluid px-4 mt-3">

  <div className="c-5 d-flex flex-row-reverse">

    <div className="div-5 ms-5">

      <div
        className="div-4 ps-3 pe-5"
        style={{
          display: "flex",
          flexDirection: "column",
          marginTop: "180px",
        }}
      >
        <div>
          <h3>
            Join a supportive developer community
          </h3>
        </div>

        <div className="mt-4">
          <p
            style={{
              fontSize: "17px",
              fontWeight: "400",
              color: "#737373",
            }}
          >
            Connect with peers for code reviews, career advice,
            and friendship. Beat imposter syndrome alongside
            developers who understand your journey, guided by
            mentors who've walked this path.
          </p>
        </div>
      </div>

    </div>

    <div
      className="p-4"
      style={{ width: "100%" }}
    >
      <img
        src="http://127.0.0.1:5502/Assests/image/home-why-4.webp"
        alt="Community"
        style={{
          width: "100%",
          height: "100%",
        }}
      />
    </div>

  </div>
</div>
   </>
  )
}
