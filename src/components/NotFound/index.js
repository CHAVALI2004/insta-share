import {Link} from 'react-router-dom'
import './index.css'

const NotFound = () => (
  <div className="not-found-container">
    <img
      src="https://res.cloudinary.com/ddwur8gbd/image/upload/v1783180161/erroring_1_fbgteh.png"
      alt="page not found"
      className="not-found-image"
    />

    <h1 className="not-found-heading">Page not found</h1>

    <p className="not-found-description">
      We are sorry, the page you requested could not be found. Please go back to
      the homepage.
    </p>

    <Link to="/">
      <button type="button" className="home-page-btn">
        Home Page
      </button>
    </Link>
  </div>
)

export default NotFound
