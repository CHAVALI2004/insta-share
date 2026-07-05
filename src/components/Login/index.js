import {Component} from 'react'
import Cookies from 'js-cookie'
import './index.css'

class Login extends Component {
  state = {
    username: '',
    password: '',
    errorMsg: '',
    showError: false,
  }

  componentDidMount() {
    const jwtToken = Cookies.get('jwt_token')

    if (jwtToken !== undefined) {
      const {history} = this.props
      history.replace('/')
    }
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onSubmitSuccess = jwtToken => {
    Cookies.set('jwt_token', jwtToken, {expires: 30})

    const {history} = this.props
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({
      errorMsg,
      showError: true,
    })
  }

  onSubmitForm = async event => {
    event.preventDefault()

    const {username, password} = this.state

    const userDetails = {
      username,
      password,
    }

    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch('https://apis.ccbp.in/login', options)
    const data = await response.json()

    if (response.ok) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  render() {
    const {username, password, errorMsg, showError} = this.state

    return (
      <div className="login-bg">
        <div className="login-container">
          <div className="image-container">
            <img
              src="https://res.cloudinary.com/ddwur8gbd/image/upload/v1782745085/Illustration_xhd5bu.png"
              alt="website login"
              className="login-image"
            />
          </div>

          <form className="login-card" onSubmit={this.onSubmitForm}>
            <img
              src="https://res.cloudinary.com/ddwur8gbd/image/upload/v1782836625/Standard_Collection_8_bj6dar.png"
              alt="website logo"
              className="logo"
            />

            <h1 className="logo-para">Insta Share</h1>

            <div className="input-container">
              <label htmlFor="username" className="label">
                USERNAME
              </label>

              <input
                id="username"
                type="text"
                value={username}
                className="input"
                onChange={this.onChangeUsername}
                placeholder="rahul"
              />
            </div>

            <div className="input-container">
              <label htmlFor="password" className="label">
                PASSWORD
              </label>

              <input
                id="password"
                type="password"
                value={password}
                className="input"
                onChange={this.onChangePassword}
                placeholder="rahul@2021"
              />
            </div>

            {showError && <p className="error-msg">*{errorMsg}</p>}

            <button type="submit" className="login-btn">
              Login
            </button>
          </form>
        </div>
      </div>
    )
  }
}

export default Login
