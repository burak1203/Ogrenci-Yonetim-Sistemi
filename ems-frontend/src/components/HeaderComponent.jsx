import { NavLink } from "react-router-dom";

const HeaderComponent = () => {
  return (
    <div>
      <header>
        <nav className="navbar navbar-expand-lg navbar-dark">
          <div className="container">
            <a className="navbar-brand d-flex align-items-center" href="/">
              <i className="bi bi-mortarboard-fill me-2 fs-4"></i>
              Öğrenci Yönetim Sistemi
            </a>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <NavLink className="nav-link" to="/students">
                    <i className="bi bi-people-fill me-1"></i> Öğrenciler
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/departments">
                    <i className="bi bi-building-fill me-1"></i> Departmanlar
                  </NavLink>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </header>
    </div>
  );
};

export default HeaderComponent;
