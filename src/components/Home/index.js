import {Component} from 'react'
import Header from '../Header'
import ReactSlick from '../ReactSlick'
import Posts from '../Posts'
import SearchPosts from '../SearchPosts'
import './index.css'

class Home extends Component {
  state = {
    isSearching: false,
    searchInput: '',
  }

  onSearch = searchInput => {
    const trimmedInput = searchInput.trim()

    if (trimmedInput === '') {
      this.setState({
        isSearching: false,
        searchInput: '',
      })
    } else {
      this.setState({
        isSearching: true,
        searchInput: trimmedInput,
      })
    }
  }

  clearSearch = () => {
    this.setState({
      isSearching: false,
      searchInput: '',
    })
  }

  render() {
    const {isSearching, searchInput} = this.state

    return (
      <div className="home-con">
        <Header onSearch={this.onSearch} clearSearch={this.clearSearch} />

        {isSearching ? (
          <SearchPosts searchInput={searchInput} />
        ) : (
          <>
            <ReactSlick />
            <Posts />
          </>
        )}
      </div>
    )
  }
}

export default Home
