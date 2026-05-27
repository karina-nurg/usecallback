import { memo } from 'react'

function UserCard({ user, isFavorite, onToggle }) {
  return (
    <li className="user">
      <div className="user-info">
        <span className="user-name">{user.name}</span>
        <span className="user-email">{user.email}</span>
        {user.city && <span className="user-city">{user.city}</span>}
      </div>
      <button
        type="button"
        className={`fav-btn ${isFavorite ? 'fav-btn-on' : ''}`}
        onClick={() => onToggle(user.id)}
        aria-pressed={isFavorite}
      >
        <span className="fav-icon" aria-hidden="true">{isFavorite ? '★' : '☆'}</span>
        {isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
      </button>
    </li>
  )
}

export default memo(UserCard)
