import { Link } from "react-router-dom";

const Header = () => {
    return (
        <nav class="navbar navbar-expand-lg navbar-light bg-light mb-3">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Maternal Health</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
      <ul class="nav justify-content-end">
        <li class="nav-item">
          <Link class="nav-link active" aria-current="page" to="/home">Home</Link>
      
        </li>
        <li class="nav-item">
          <Link class="nav-link" to="/about">About</Link >
        </li>
        <li class="nav-item">
          <Link class="nav-link" to="/service">Service</Link>
        </li>
        <li class="nav-item">
          <Link class="nav-link" to="/contact">Contact</Link>
        </li>
      </ul>
  </div>
</nav>
    );
}

export default Header;