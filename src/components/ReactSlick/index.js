import {Component} from 'react'
import Slider from 'react-slick'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import './index.css'

const appConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  progress: 'PROGRESS',
}

const settings = {
  dots: false,
  infinite: false,
  speed: 500,
  slidesToShow: 7,
  slidesToScroll: 3,
  centerPadding: '0px',
  responsive: [
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 2,
      },
    },
  ],
}

class ReactSlick extends Component {
  state = {
    status: appConstants.initial,
    stories: [],
  }

  componentDidMount() {
    this.getData()
  }

  success = data => {
    const updatedStories = data.users_stories.map(eachStory => ({
      userId: eachStory.user_id,
      userName: eachStory.user_name,
      storyUrl: eachStory.story_url,
    }))

    this.setState({
      stories: updatedStories,
      status: appConstants.success,
    })
  }

  failure = () => {
    this.setState({
      status: appConstants.failure,
    })
  }

  getData = async () => {
    this.setState({
      status: appConstants.progress,
    })

    const jwtToken = Cookies.get('jwt_token')

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(
      'https://apis.ccbp.in/insta-share/stories',
      options,
    )

    const data = await response.json()

    if (response.ok) {
      this.success(data)
    } else {
      this.failure()
    }
  }

  renderSuccessView = () => {
    const {stories} = this.state

    return (
      <Slider {...settings}>
        {stories.map(eachStory => (
          <div className="story-item" key={eachStory.userId}>
            <img
              src={eachStory.storyUrl}
              alt="user story"
              className="story-image"
            />
            <p className="story-name">{eachStory.userName}</p>
          </div>
        ))}
      </Slider>
    )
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

      <p className="failure-text">Something went wrong. Please try again</p>

      <button type="button" className="retry-btn" onClick={this.getData}>
        Try again
      </button>
    </div>
  )

  renderAllViews = () => {
    const {status} = this.state

    switch (status) {
      case appConstants.success:
        return this.renderSuccessView()
      case appConstants.progress:
        return this.renderLoaderView()
      case appConstants.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    return <div className="stories-container">{this.renderAllViews()}</div>
  }
}

export default ReactSlick
