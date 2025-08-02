import {Component} from 'react'
import Loader from 'react-loader-spinner'
import LanguageFilterItem from '../LanguageFilterItem'
import RepositoryItem from '../RepositoryItem'
import './index.css'

const languageFiltersData = [
  {id: 'ALL', language: 'All'},
  {id: 'JAVASCRIPT', language: 'Javascript'},
  {id: 'RUBY', language: 'Ruby'},
  {id: 'JAVA', language: 'Java'},
  {id: 'CSS', language: 'CSS'},
]

class GithubPopularRepos extends Component {
  state = {
    selectedLanguage: 'ALL',
    repoList: [],
    isLoading: true,
    apiStatus: 'INITIAL',
  }

  componentDidMount() {
    this.getListItems()
  }

  getListItems = async () => {
    const {selectedLanguage} = this.state
    this.setState({isLoading: true})

    const response = await fetch(
      `https://apis.ccbp.in/popular-repos?language=${selectedLanguage}`,
    )
    if (response.ok) {
      const data = await response.json()

      const formattedData = data.popular_repos.map(eachItem => ({
        id: eachItem.id,
        name: eachItem.name,
        issuesCount: eachItem.issues_count,
        forksCount: eachItem.forks_count,
        starsCount: eachItem.stars_count,
        avatarUrl: eachItem.avatar_url,
      }))

      this.setState({
        repoList: formattedData,
        apiStatus: 'SUCCESS',
        isLoading: false,
      })
    } else {
      this.setState({apiStatus: 'SUCCESS', isLoading: false})
    }
  }

  changeSelectedItem = id => {
    this.setState({selectedLanguage: id}, this.getListItems)
  }

  renderListItems = () => {
    const {repoList} = this.state
    return (
      <ul className="repo-list-Items">
        {repoList.map(eachListItem => (
          <RepositoryItem itemDetails={eachListItem} key={eachListItem.id} />
        ))}
      </ul>
    )
  }

  renderFailView = () => (
    <div>
      <img
        className="failure-view-img"
        alt="failure view"
        src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
      />
      <h1>Something Went Wrong</h1>
    </div>
  )

  render() {
    const {selectedLanguage, isLoading, apiStatus} = this.state
    return (
      <div className="app-container">
        <h1 className="heading">Popular</h1>
        <ul className="filter-item-list">
          {languageFiltersData.map(eachItem => (
            <LanguageFilterItem
              key={eachItem.id}
              eachItem={eachItem}
              selectedLanguage={selectedLanguage}
              changeSelectedItem={this.changeSelectedItem}
            />
          ))}
        </ul>
        {isLoading ? (
          <div data-testid="loader">
            <Loader type="ThreeDots" color="#0284c7" height={80} width={80} />
          </div>
        ) : apiStatus === 'SUCCESS' ? (
          this.renderListItems()
        ) : (
          this.renderFailView()
        )}
      </div>
    )
  }
}

export default GithubPopularRepos
