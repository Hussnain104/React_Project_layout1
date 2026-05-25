import React from 'react'

export default function About() {
  return (
    <div className="a-2 container-fluid px-5 mb-4">
  <div
    className="a-1 pt-3 pb-2 pe-5 mx-5 text-white rounded-3"
    style={{
      display: "flex",
      justifyContent: "space-between",
      backgroundColor: "#3E54A3",
    }}
  >
    
    {/* Left Side */}
    <div className="ps-5">
      <h3 style={{ fontSize: "21px" }}>
        Get AI-powered feedback on every solution submission
      </h3>

      <p style={{ fontSize: "13px" }}>
        Join thousands of developers getting personalized insights with every
        submission to level up faster.
      </p>
    </div>

    {/* Right Side */}
    <div>
      <button
        type="button"
        className="btn mt-2 px-4 py-2 rounded-5 bg-white"
        style={{ borderColor: "#36488F" }}
      >
        <a
          href="/start"
          style={{
            textDecoration: "none",
            fontStyle: "italic",
            fontWeight: "bold",
            color: "#36488F",
          }}
        >
          LEARN ABOUT PRO
        </a>
      </button>
    </div>

  </div>
</div>
  )
}
