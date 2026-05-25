import React from "react";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-white pt-1 px-4">
      <div className="container-fluid">

        {/* Logo */}
        <a
          className="navbar-brand "
          href="/logo"
          style={{
            fontFamily:
              "'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif",
          }}
        >
          <img
            src="https://static.cdnlogo.com/logos/f/56/frontendmentor.svg"
            alt="logo"
            style={{ marginRight: "10px", width: "30px" }}
          />
          Frontend Mentor
        </a>

        {/* Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarScroll"
          aria-controls="navbarScroll"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse" id="navbarScroll">

          <ul className="navbar-nav ms-auto align-items-lg-center">

            {/* Explore */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle fw-bold"
                href="/explore"
                role="button"
                data-bs-toggle="dropdown"
              >
                EXPLORE
              </a>

              <ul className="dropdown-menu">

                <li>
                  <a className="dropdown-item" href="/learning-path">
                    <i
                      className="fa-solid fa-wave-square me-2"
                    ></i>
                    LEARNING PATH
                  </a>
                </li>

                <li><hr className="dropdown-divider" /></li>

                <li>
                  <a className="dropdown-item" href="/challenges">
                    <i
                      className="fa-solid fa-chalkboard me-2"
                    ></i>
                    CHALLENGES
                  </a>
                </li>

              </ul>
            </li>

            {/* Companies */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle fw-bold"
                href="/for-companies"
                role="button"
                data-bs-toggle="dropdown"
              >
                FOR COMPANIES
              </a>

              <ul className="dropdown-menu">
                <li>
                  <a className="dropdown-item" href="/hire-developer">
                    HIRE DEVELOPER
                  </a>
                </li>

                <li><hr className="dropdown-divider" /></li>

                <li>
                  <a className="dropdown-item" href="/train-developer">
                    TRAIN DEVELOPER
                  </a>
                </li>
              </ul>
            </li>

            {/* Pro */}
            <li className="nav-item">
              <a className="nav-link fw-bold" href="/pro">
                UNLOCK{" "}
                <mark
                  style={{
                    backgroundColor: "#023578",
                    color: "white",
                    borderRadius: "5px",
                    padding: "3px 8px",
                  }}
                >
                  PRO
                </mark>
              </a>
            </li>

            {/* Login */}
            <li className="nav-item ms-lg-3 mt-3 mt-lg-0">
              <a
                className="btn btn-dark rounded-pill px-4"
                href="/login"
              >
                LOGIN WITH GITHUB
                <i
                  className="fa-brands fa-github ms-2"
                ></i>
              </a>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}