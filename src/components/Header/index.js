import {Component} from 'react'
import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import {FaSearch, FaBars, FaTimes} from 'react-icons/fa'
import './index.css'

class Header extends Component {
  state = {
    showMenu: false,
    showSearch: false,
    searchInput: '',
  }

  toggleMenu = () => {
    this.setState(prevState => ({
      showMenu: !prevState.showMenu,
    }))
  }

  onChangeSearch = event => {
    this.setState({
      searchInput: event.target.value,
    })
  }

  onClickSearch = () => {
    this.setState({
      showSearch: true,
      showMenu: false,
    })
  }

  onClickSearchButton = () => {
    const {onSearch} = this.props
    const {searchInput} = this.state

    if (onSearch) {
      onSearch(searchInput)
    }

    this.setState({
      showMenu: false,
    })
  }

  onKeyDown = event => {
    if (event.key === 'Enter') {
      this.onClickSearchButton()
    }
  }

  onClickHome = () => {
    const {clearSearch} = this.props

    if (clearSearch) {
      clearSearch()
    }

    this.setState({
      showMenu: false,
      showSearch: false,
      searchInput: '',
    })
  }

  onClickProfile = () => {
    this.setState({
      showMenu: false,
      showSearch: false,
    })
  }

  onLogout = () => {
    const {history} = this.props

    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  render() {
    const {showMenu, showSearch, searchInput} = this.state
    const {location} = this.props

    const activeTab = location.pathname === '/my-profile' ? 'Profile' : 'Home'

    return (
      <>
        <nav className="header-con">
          <Link to="/" className="logo-link" onClick={this.onClickHome}>
            <img
              src="https://res.cloudinary.com/ddwur8gbd/image/upload/v1782836625/Standard_Collection_8_bj6dar.png"
              alt="website logo"
              className="logo1"
            />

            <h1 className="logo-para1">Insta Share</h1>
          </Link>

          <div className="desktop-nav">
            <div className="search-con">
              <input
                type="search"
                placeholder="Search Caption"
                className="search-input"
                value={searchInput}
                onChange={this.onChangeSearch}
                onKeyDown={this.onKeyDown}
              />

              <button
                type="button"
                className="search-btn"
                testid="searchIcon"
                onClick={this.onClickSearchButton}
              >
                <FaSearch />
              </button>
            </div>

            <Link
              to="/"
              className={activeTab === 'Home' ? 'nav-link active' : 'nav-link'}
              onClick={this.onClickHome}
            >
              Home
            </Link>

            <Link
              to="/my-profile"
              className={
                activeTab === 'Profile' ? 'nav-link active' : 'nav-link'
              }
              onClick={this.onClickProfile}
            >
              Profile
            </Link>

            <button
              type="button"
              className="logout-btn"
              onClick={this.onLogout}
            >
              Logout
            </button>
          </div>

          <button type="button" className="menu-btn" onClick={this.toggleMenu}>
            <FaBars />
          </button>
        </nav>
        {showMenu && (
          <div className="mobile-menu">
            <div className="mobile-links">
              <Link
                to="/"
                className={
                  activeTab === 'Home' ? 'nav-link active' : 'nav-link'
                }
                onClick={this.onClickHome}
              >
                Home
              </Link>

              <button
                type="button"
                className="mobile-search-link"
                onClick={this.onClickSearch}
              >
                Search
              </button>

              <Link
                to="/my-profile"
                className={
                  activeTab === 'Profile' ? 'nav-link active' : 'nav-link'
                }
                onClick={this.onClickProfile}
              >
                Profile
              </Link>

              <button
                type="button"
                className="logout-btn"
                onClick={this.onLogout}
              >
                Logout
              </button>
            </div>

            <button
              type="button"
              className="close-btn"
              onClick={this.toggleMenu}
            >
              <FaTimes />
            </button>
          </div>
        )}

        {showSearch && (
          <div className="mobile-search">
            <div className="search-con">
              <input
                type="search"
                placeholder="Search Caption"
                className="search-input"
                value={searchInput}
                onChange={this.onChangeSearch}
                onKeyDown={this.onKeyDown}
              />

              <button
                type="button"
                className="search-btn"
                testid="searchIcon"
                onClick={this.onClickSearchButton}
              >
                <FaSearch />
              </button>
            </div>
          </div>
        )}
      </>
    )
  }
}

export default withRouter(Header)
