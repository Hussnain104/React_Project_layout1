import React from 'react'

export default function Foot() {
  return (
    <>
    {/* footer */}

<footer>
 
    <hr />

<div className="footer-2 container-fluid d-flex justify-content-between">
  
  <div>
    <p style={{ color: "#6c6868" }}>
      &copy; Frontend Mentor 2019 - 2026
    </p>
  </div>

  <div>
    <ul
      style={{ listStyle: "none" }}
      className="d-flex gap-4"
    >
      <li className="link">
        <a href="/terms">Terms</a>
      </li>

      <li className="link">
        <a href="/privacy-policy">Privacy Policy</a>
      </li>

      <li className="link">
        <a href="/cookies-policy">Cookies Policy</a>
      </li>

      <li className="link">
        <a href="/license">License</a>
      </li>
    </ul>
  </div>

</div>

</footer>
    </>
  )
}
