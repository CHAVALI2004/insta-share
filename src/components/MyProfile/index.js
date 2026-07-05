import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {BsGrid3X3} from 'react-icons/bs'
import {BiCamera} from 'react-icons/bi'
import SomethingWentWrong from '../SomethingWentWrong'
import Header from '../Header'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class MyProfile extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    profile: {},
  }

  componentDidMount() {
    this.getProfile()
  }

  getProfile = async () => {
    this.setState({
      apiStatus: apiStatusConstants.inProgress,
    })

    const jwtToken = Cookies.get('jwt_token')

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(
      'https://apis.ccbp.in/insta-share/my-profile',
      options,
    )

    const data = await response.json()

    if (response.ok) {
      const profileDetails = data.profile

      const updatedProfile = {
        id: profileDetails.id,
        userId: profileDetails.user_id,
        userName: profileDetails.user_name,
        profilePic: profileDetails.profile_pic,
        followersCount: profileDetails.followers_count,
        followingCount: profileDetails.following_count,
        postsCount: profileDetails.posts_count,
        userBio: profileDetails.user_bio,
        stories: profileDetails.stories.map(eachStory => ({
          id: eachStory.id,
          image: eachStory.image,
        })),
        posts: profileDetails.posts.map(eachPost => ({
          id: eachPost.id,
          image: eachPost.image,
        })),
      }

      this.setState({
        profile: updatedProfile,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({
        apiStatus: apiStatusConstants.failure,
      })
    }
  }

  renderLoaderView = () => (
    <div className="my-profile-loader" testid="loader">
      <Loader type="TailSpin" color="#4094EF" height={50} width={50} />
    </div>
  )

  renderFailureView = () => <SomethingWentWrong retry={this.getProfile} />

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
      <div className="my-profile-container">
        <div className="my-profile-top-section">
          <img src={profilePic} alt="my profile" className="my-profile-image" />

          <div className="my-profile-details">
            <h1 className="my-profile-heading">{userName}</h1>

            <div className="my-profile-count-container">
              <p className="my-profile-count">
                <span className="count-number">{postsCount}</span>
                <span className="count-data">posts</span>
              </p>

              <p className="my-profile-count">
                <span className="count-number">{followersCount}</span>
                <span className="count-data">followers</span>
              </p>

              <p className="my-profile-count">
                <span className="count-number">{followingCount}</span>
                <span className="count-data">following</span>
              </p>
            </div>
          </div>
        </div>

        <div className="my-profile-info">
          <p className="my-profile-name">{userId}</p>
          <p className="my-profile-bio">{userBio}</p>
        </div>

        <ul className="my-profile-stories-list">
          {stories.map(eachStory => (
            <li key={eachStory.id} className="my-profile-story-item">
              <img
                src={eachStory.image}
                alt="my story"
                className="my-profile-story-image"
              />
            </li>
          ))}
        </ul>

        <hr className="my-profile-line" />

        <div className="my-profile-posts-heading">
          <BsGrid3X3 className="my-profile-grid-icon" />
          <h2 className="my-profile-posts-title">Posts</h2>
        </div>

        {posts.length === 0 ? (
          <div className="my-profile-no-posts">
            <BiCamera className="my-profile-camera-icon" />
            <h1 className="my-profile-no-posts-heading">No Posts Yet</h1>
          </div>
        ) : (
          <ul className="my-profile-posts-list">
            {posts.map(eachPost => (
              <li key={eachPost.id} className="my-profile-post-item">
                <img
                  src={eachPost.image}
                  alt="my post"
                  className="my-profile-post-image"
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
      case apiStatusConstants.success:
        return this.renderSuccessView()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      case apiStatusConstants.inProgress:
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

export default MyProfile
