import './index.css'

const RepositoryItem = props => {
  const {itemDetails} = props
  const {name, issuesCount, forksCount, starsCount, avatarUrl} = itemDetails
  return (
    <li className="repo-list-item">
      <img className="list-item-img" alt={name} src={avatarUrl} />
      <h1 className="list-item-name">{name}</h1>
      <p className="list-item-description">
        <img
          alt="stars"
          src="https://assets.ccbp.in/frontend/react-js/stars-count-img.png"
          className="item-icons"
        />
        {starsCount} stars
      </p>
      <p className="list-item-description">
        <img
          alt="forks"
          src="https://assets.ccbp.in/frontend/react-js/forks-count-img.png"
          className="item-icons"
        />
        {forksCount} forks
      </p>
      <p className="list-item-description">
        <img
          alt="open issues"
          src="https://assets.ccbp.in/frontend/react-js/issues-count-img.png"
          className="item-icons"
        />
        {issuesCount} open issues
      </p>
    </li>
  )
}

export default RepositoryItem
