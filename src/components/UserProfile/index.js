import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {BsGrid3X3} from 'react-icons/bs'
import {BiCamera} from 'react-icons/bi'
import Header from '../Header'
import SomethingWentWrong from '../SomethingWentWrong'
import './index.css'

const apiStatusConstants = {
  INITIAL: 'INITIAL',
  SUCCESS: 'SUCCESS',
  FAILURE: 'FAILURE',
  IN_PROGRESS: 'IN_PROGRESS',
}

class UserProfile extends Component {
  state = {
    apiStatus: apiStatusConstants.INITIAL,
    profile: {},
  }

  componentDidMount() {
    this.getUserProfile()
  }

  getUserProfile = async () => {
    this.setState({
      apiStatus: apiStatusConstants.IN_PROGRESS,
    })

    const jwtToken = Cookies.get('jwt_token')

    const {
      match: {
        params: {userId},
      },
    } = this.props

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(
      `https://apis.ccbp.in/insta-share/users/${userId}`,
      options,
    )

    if (response.ok) {
      const data = await response.json()

      const details = data.user_details

      const updatedProfile = {
        id: details.id,
        userId: details.user_id,
        userName: details.user_name,
        profilePic: details.profile_pic,
        followersCount: details.followers_count,
        followingCount: details.following_count,
        postsCount: details.posts_count,
        userBio: details.user_bio,
        stories: details.stories.map(each => ({
          id: each.id,
          image: each.image,
        })),
        posts: details.posts.map(each => ({
          id: each.id,
          image: each.image,
        })),
      }

      this.setState({
        profile: updatedProfile,
        apiStatus: apiStatusConstants.SUCCESS,
      })
    } else {
      this.setState({
        apiStatus: apiStatusConstants.FAILURE,
      })
    }
  }

  renderLoaderView = () => (
    <div className="user-profile-loader" testid="loader">
      <Loader type="TailSpin" color="#4094EF" height={50} width={50} />
    </div>
  )

  renderFailureView = () => <SomethingWentWrong retry={this.getUserProfile} />

  renderSuccessView = () => {
    const {profile} = this.state

    const {
      userId,
      userName,
      profilePic,
      followersCount,
      followingCount,
      postsCount,
      userBio,
      stories,
      posts,
    } = profile

    return (
      <div className="user-profile-container">
        <div className="user-profile-top-section">
          <img
            src={profilePic}
            alt="user profile"
            className="user-profile-image"
          />

          <div className="user-profile-details">
            <h1 className="user-profile-heading">{userName}</h1>

            <div className="user-profile-count-container">
              <p className="user-profile-count">
                <strong>{postsCount}</strong> posts
              </p>

              <p className="user-profile-count">
                <strong>{followersCount}</strong> followers
              </p>

              <p className="user-profile-count">
                <strong>{followingCount}</strong> following
              </p>
            </div>
          </div>
        </div>

        <div className="my-profile-info">
          <p className="my-profile-name">{userId}</p>
          <p className="my-profile-bio">{userBio}</p>
        </div>

        <ul className="user-profile-stories-list">
          {stories.map(eachStory => (
            <li key={eachStory.id} className="user-profile-story-item">
              <img
                src={eachStory.image}
                alt="user story"
                className="user-profile-story-image"
              />
            </li>
          ))}
        </ul>

        <hr className="user-profile-line" />

        <div className="user-profile-posts-heading">
          <BsGrid3X3 className="user-profile-grid-icon" />
          <h2 className="user-profile-posts-title">Posts</h2>
        </div>

        {posts.length === 0 ? (
          <div className="user-profile-no-posts">
            <BiCamera className="user-profile-camera-icon" />
            <h1 className="user-profile-no-posts-heading">No Posts Yet</h1>
          </div>
        ) : (
          <ul className="user-profile-posts-list">
            {posts.map(eachPost => (
              <li key={eachPost.id} className="user-profile-post-item">
                <img
                  src={eachPost.image}
                  alt="user post"
                  className="user-profile-post-image"
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    )
  }

  renderAllViews = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.SUCCESS:
        return this.renderSuccessView()

      case apiStatusConstants.FAILURE:
        return this.renderFailureView()

      case apiStatusConstants.IN_PROGRESS:
        return this.renderLoaderView()

      default:
        return null
    }
  }

  render() {
    return (
      <>
        <Header />
        {this.renderAllViews()}
      </>
    )
  }
}

export default UserProfile
