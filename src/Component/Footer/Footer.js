import React from 'react'

export default function Footer() {
  return (
    <>
    {/* footer */}

<footer>
  <div className="container-fluid">
    <div className="f1 d-flex justify-content-between">
      
      <div>
        <a
          className="text-dark"
          href="/fronted"
          style={{
            textDecoration: "none",
            fontFamily:
              "'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif",
            fontSize: "30px",
          }}
        >
          <img
            src="https://static.cdnlogo.com/logos/f/56/frontendmentor.svg"
            width="30"
            alt="logo"
            style={{ marginRight: "10px" }}
          />
          Frontend Mentor
        </a>
      </div>

      <div>
        <ul className="d-flex gap-4" style={{ listStyle: "none" }}>
          
          <li>
            <a className="nav-link text-dark" href="/discord">
              <i
                className="fa-brands fa-discord"
                style={{ color: "#06B6D4", fontSize: "30px" }}
              ></i>
            </a>
          </li>

          <li>
            <a className="nav-link text-dark" href="/twitter">
              <i
                className="fa-brands fa-x-twitter"
                style={{ color: "#06B6D4", fontSize: "30px" }}
              ></i>
            </a>
          </li>

          <li>
            <a className="nav-link text-dark" href="/linkedin">
              <i
                className="rounded-2 fa-brands fa-linkedin-in"
                style={{
                  color: "white",
                  backgroundColor: "#06B6D4",
                  fontSize: "30px",
                }}
              ></i>
            </a>
          </li>

          <li>
            <a className="nav-link text-dark" href="/facebook">
              <i
                className="fa-brands fa-facebook"
                style={{ color: "#06B6D4", fontSize: "30px" }}
              ></i>
            </a>
          </li>
        </ul>
      </div>
    </div>
  </div>

  {/* Newsletter */}

  <div className="f2 container-fluid px-5">
    <h3 className="mb-3 mt-5" style={{ color: "#3E54A3" }}>
      Stay up to date
    </h3>

    <div style={{ width: "50%", color: "#6c6868" }}>
      <p className="pe-5" style={{ fontSize: "20px" }}>
        with new challenges, featured solutions, selected articles, and our
        latest news
      </p>
    </div>

    <div style={{ width: "50%" }}>
      <form className="d-flex" role="search">
        <input
          className="form-control me-2"
          type="search"
          placeholder="email@example.com"
          aria-label="Search"
        />

        <button
          className="px-5 rounded-5 py-2 btn btn-danger"
          style={{ fontStyle: "italic" }}
          type="submit"
        >
          Subscribe
        </button>
      </form>
    </div>
  </div>

  {/* Footer Links */}

  <div className="f3 container-fluid d-flex gap-5 py-5">

    <div>
      <ul style={{ listStyle: "none", color: "#6c6868" }}>
        <h5 className="text-dark" style={{ fontWeight: "bold" }}>
          Frontend Mentor
        </h5>

        <li className="link"><a href="/unlock-pro">Unlock Pro</a></li>
        <li className="link"><a href="/contact-us">Contact us</a></li>
        <li className="link"><a href="/faqs">FAQs</a></li>
        <li className="link"><a href="/become-a-partner">Become a partner</a></li>
        <li className="link"><a href="/use-cases">Use cases</a></li>
      </ul>
    </div>

    <div>
      <ul style={{ listStyle: "none", color: "#6c6868" }}>
        <h5 className="text-dark" style={{ fontWeight: "bold" }}>
          Explore
        </h5>

        <li className="link"><a href="/learning-paths">Learning paths</a></li>
        <li className="link"><a href="/challenges">Challenges</a></li>
        <li className="link"><a href="/solutions">Solutions</a></li>
        <li className="link"><a href="/articles">Articles</a></li>
        <li className="link"><a href="/guides">Guides</a></li>
      </ul>
    </div>

    <div>
      <ul style={{ listStyle: "none", color: "#6c6868" }}>
        <h5 className="text-dark" style={{ fontWeight: "bold" }}>
          Community
        </h5>

        <li className="link"><a href="/discord">Discord</a></li>
        <li className="link"><a href="/guidelines">Guidelines</a></li>
      </ul>
    </div>

    <div>
      <ul style={{ listStyle: "none", color: "#6c6868" }}>
        <h5 className="text-dark" style={{ fontWeight: "bold" }}>
          For companies
        </h5>

        <li className="link"><a href="/hire">Hire developers</a></li>
        <li className="link"><a href="/train">Train developers</a></li>
      </ul>
    </div>

  </div>
</footer>
    </>
  )
}
