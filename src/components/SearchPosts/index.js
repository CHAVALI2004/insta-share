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

class SearchPosts extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    posts: [],
  }

  componentDidMount() {
    this.getSearchPosts()
  }

  componentDidUpdate(prevProps) {
    const {searchInput} = this.props

    if (prevProps.searchInput !== searchInput) {
      this.getSearchPosts()
    }
  }

  getSearchPosts = async () => {
    const {searchInput} = this.props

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
      `https://apis.ccbp.in/insta-share/posts?search=${searchInput}`,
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

  renderLoader = () => (
    <div className="search-loader" testid="loader">
      <Loader type="TailSpin" color="#4094EF" height={50} width={50} />
    </div>
  )

  renderFailure = () => (
    <div className="search-failure">
      <img
        src="https://res.cloudinary.com/dc2r0h6g5/image/upload/v1683534147/alert-triangle_hm7xgn.png"
        alt="failure view"
        className="search-failure-image"
      />

      <p className="failure-view-text">
        Something went wrong. Please try again
      </p>

      <button type="button" className="retry-btn" onClick={this.getSearchPosts}>
        Try again
      </button>
    </div>
  )

  renderNoResults = () => (
    <div className="search-empty">
      <img
        src="https://assets.ccbp.in/frontend/react-js/instagram-mini-project/no-posts-img.png"
        alt="search not found"
        className="search-empty-image"
      />

      <h1 className="search-empty-heading">Search Not Found</h1>

      <p className="search-empty-description">
        Try different keyword or search again
      </p>
    </div>
  )

  renderSuccess = () => {
    const {posts} = this.state

    if (posts.length === 0) {
      return this.renderNoResults()
    }

    return (
      <div className="search-results-container">
        <h1 className="search-results-heading">Search Results</h1>

        <ul className="search-posts-list">
          {posts.map(eachPost => (
            <PostItem key={eachPost.postId} postDetails={eachPost} />
          ))}
        </ul>
      </div>
    )
  }

  renderAllViews = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderSuccess()

      case apiStatusConstants.failure:
        return this.renderFailure()

      case apiStatusConstants.inProgress:
        return this.renderLoader()

      default:
        return null
    }
  }

  render() {
    return <div className="search-posts-container">{this.renderAllViews()}</div>
  }
}

export default SearchPosts
