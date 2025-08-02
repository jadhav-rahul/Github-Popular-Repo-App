import './index.css'

const LanguageFilterItem = props => {
  const {eachItem, selectedLanguage, changeSelectedItem} = props
  const {id, language} = eachItem

  const onClickItem = () => {
    changeSelectedItem(id)
  }

  const activeClassName = selectedLanguage === id ? 'selected-btn' : ''

  return (
    <li className="filter-item">
      <button
        type="button"
        className={`filter-btn ${activeClassName}`}
        onClick={onClickItem}
      >
        {language}
      </button>
    </li>
  )
}

export default LanguageFilterItem
