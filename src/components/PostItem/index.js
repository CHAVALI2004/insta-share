import {Component} from 'react'
import Cookies from 'js-cookie'
import {Link} from 'react-router-dom'
import {BsHeartFill, BsHeart} from 'react-icons/bs'
import {FaRegComment} from 'react-icons/fa'
import {BiShareAlt} from 'react-icons/bi'
import './index.css'

class PostItem extends Component {
  state = {
    isLiked: false,
    likesCount: 0,
  }

  componentDidMount() {
    const {postDetails} = this.props

    this.setState({
      likesCount: postDetails.likesCount,
    })
  }

  onClickLike = async () => {
    const {isLiked} = this.state
    const {postDetails} = this.props

    const jwtToken = Cookies.get('jwt_token')

    const options = {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        like_status: !isLiked,
      }),
    }

    const response = await fetch(
      `https://apis.ccbp.in/insta-share/posts/${postDetails.postId}/like`,
      options,
    )

    if (response.ok) {
      this.setState(prevState => ({
        isLiked: !prevState.isLiked,
        likesCount: prevState.isLiked
          ? prevState.likesCount - 1
          : prevState.likesCount + 1,
      }))
    }
  }

  render() {
    const {postDetails} = this.props

    const {
      userId,
      userName,
      profilePic,
      imageUrl,
      caption,
      createdAt,
      comments,
    } = postDetails

    const {isLiked, likesCount} = this.state

    return (
      <li className="post-card">
        <div className="profile-container">
          <img
            src={profilePic}
            alt="post author profile"
            className="profile-pic"
          />

          <Link to={`/users/${userId}`} className="nav-link">
            <h1 className="user-name">{userName}</h1>
          </Link>
        </div>

        <img src={imageUrl} alt="post" className="post-image" />

        <div className="icons-container">
          <button type="button" className="icon-btn" onClick={this.onClickLike}>
            {isLiked ? (
              <BsHeartFill className="liked-icon" testid="unLikeIcon" />
            ) : (
              <BsHeart className="icon" testid="likeIcon" />
            )}
          </button>

          <button type="button" className="icon-btn">
            <FaRegComment className="icon" />
          </button>

          <button type="button" className="icon-btn">
            <BiShareAlt className="icon" />
          </button>
        </div>

        <p className="likes">{likesCount} likes</p>

        <p className="caption">
          <Link to={`/users/${userId}`} className="caption-link">
            <span className="username">{userName}</span>
          </Link>{' '}
          {caption}
        </p>

        <ul className="comments-list">
          {comments.map(eachComment => (
            <li
              key={`${eachComment.userId}-${eachComment.comment}`}
              className="comment-item"
            >
              <p className="comment-text">
                <span className="comment-user">{eachComment.userName}</span>{' '}
                {eachComment.comment}
              </p>
            </li>
          ))}
        </ul>
        <p className="date">{createdAt}</p>
      </li>
    )
  }
}

export default PostItem
