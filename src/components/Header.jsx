import { NavLink } from 'react-router-dom';

export default function Header({ searchType, setSearchType }) {
  return (
    <header>
      <nav className="navbar bg-body-tertiary">
        <div className="container">
          <NavLink
            className="navbar-brand fw-bold"
            to="/"
            style={{ fontFamily: 'pacifico, cursive', color: '#f65858' }}
          >
            Meetup
          </NavLink>
          <form className="d-flex" role="search">
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search by event title and tags"
              aria-label="Search"
              value={searchType}
              onChange={(e) => setSearchType(e.target.value)}
            />
          </form>
        </div>
        <hr />
      </nav>
    </header>
  );
}
