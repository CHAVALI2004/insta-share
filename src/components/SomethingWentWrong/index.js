import './index.css'

const SomethingWentWrong = props => {
  const {retry} = props

  return (
    <div className="failure-container">
      <img
        src="https://res.cloudinary.com/ddwur8gbd/image/upload/v1783179768/Group_7522_qit3tq.png"
        alt="failure view"
        className="failure-image"
      />

      <p className="failure-text">Something went wrong. Please try again</p>

      <button type="button" className="retry-btn" onClick={retry}>
        Try again
      </button>
    </div>
  )
}

export default SomethingWentWrong
