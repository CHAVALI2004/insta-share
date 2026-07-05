import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import PostItem from '../PostItem'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Posts extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    posts: [],
  }

  componentDidMount() {
    this.getPosts()
  }

  getPosts = async () => {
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
      'https://apis.ccbp.in/insta-share/posts',
      options,
    )

    const data = await response.json()

    if (response.ok) {
      const updatedPosts = data.posts.map(eachPost => ({
        postId: eachPost.post_id,
        userId: eachPost.user_id,
        userName: eachPost.user_name,
        profilePic: eachPost.profile_pic,
        imageUrl: eachPost.post_details.image_url,
        caption: eachPost.post_details.caption,
        likesCount: eachPost.likes_count,
        createdAt: eachPost.created_at,
        comments: eachPost.comments.map(eachComment => ({
          userId: eachComment.user_id,
          userName: eachComment.user_name,
          comment: eachComment.comment,
        })),
      }))

      this.setState({
        posts: updatedPosts,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({
        apiStatus: apiStatusConstants.failure,
      })
    }
  }

  renderLoaderView = () => (
    <div className="loader-container" testid="loader">
      <Loader type="TailSpin" color="#4094EF" height={50} width={50} />
    </div>
  )

  renderFailureView = () => (
    <div className="failure-container">
      <img
        src="https://res.cloudinary.com/dc2r0h6g5/image/upload/v1683534147/alert-triangle_hm7xgn.png"
        alt="failure view"
        className="failure-image"
      />

      <p className="failure-view-text">
        Something went wrong. Please try again
      </p>

      <button type="button" className="retry-btn" onClick={this.getPosts}>
        Try again
      </button>
    </div>
  )

  renderSuccessView = () => {
    const {posts} = this.state

    return (
      <ul className="posts-list">
        {posts.map(eachPost => (
          <PostItem key={eachPost.postId} postDetails={eachPost} />
        ))}
      </ul>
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
    return <div className="posts-container">{this.renderAllViews()}</div>
  }
}

export default Posts
