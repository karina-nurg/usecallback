import { useCallback, useMemo, useState } from 'react'
import UserCard from './UserCard'
import Button from './Button'
import './App.css'

const INITIAL_USERS = [
  { id: 1, name: 'Нұрсұлтан Әбішұлы Назарбаев', email: 'nursultan@example.kz', city: 'Астана' },
  { id: 2, name: 'Айгүл Сериккызы Жұмабаева', email: 'aigul@example.kz', city: 'Алматы' },
  { id: 3, name: 'Бауыржан Мұқағалиұлы Момышұлы', email: 'bauyrzhan@example.kz', city: 'Шымкент' },
  { id: 4, name: 'Динара Қайратқызы Сатпаева', email: 'dinara@example.kz', city: 'Қарағанды' },
  { id: 5, name: 'Ерлан Тұрсынұлы Қасымов', email: 'erlan@example.kz', city: 'Атырау' },
  { id: 6, name: 'Жанар Болатқызы Әлімова', email: 'zhanar@example.kz', city: 'Ақтөбе' },
  { id: 7, name: 'Қанат Жақсыбекұлы Оспанов', email: 'kanat@example.kz', city: 'Павлодар' },
  { id: 8, name: 'Мадина Асылбекқызы Кенжебаева', email: 'madina@example.kz', city: 'Тараз' },
  { id: 9, name: 'Олжас Сұлтанұлы Тұрғанбаев', email: 'olzhas@example.kz', city: 'Көкшетау' },
  { id: 10, name: 'Сәуле Маратқызы Бекенова', email: 'saule@example.kz', city: 'Семей' },
  { id: 11, name: 'Талғат Бақытжанұлы Әбенов', email: 'talgat@example.kz', city: 'Орал' },
  { id: 12, name: 'Гүлнара Ермекқызы Жұмағали', email: 'gulnara@example.kz', city: 'Қызылорда' },
]

function App() {
  const [users] = useState(INITIAL_USERS)
  const [favorites, setFavorites] = useState(() => new Set())
  const [filter, setFilter] = useState('all')

  const toggleFavorite = useCallback((id) => {
    setFavorites((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const showAll = useCallback(() => setFilter('all'), [])
  const showFavorites = useCallback(() => setFilter('favorites'), [])

  const visibleUsers = useMemo(
    () => (filter === 'favorites' ? users.filter((u) => favorites.has(u.id)) : users),
    [users, favorites, filter],
  )

  return (
    <main className="app">
      <h1>Пользователи</h1>

      <div className="filters">
        <Button active={filter === 'all'} onClick={showAll}>
          Все ({users.length})
        </Button>
        <Button active={filter === 'favorites'} onClick={showFavorites}>
          Только избранные ({favorites.size})
        </Button>
      </div>

      {visibleUsers.length === 0 ? (
        <p className="empty">Нет избранных пользователей.</p>
      ) : (
        <ul className="user-list">
          {visibleUsers.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              isFavorite={favorites.has(user.id)}
              onToggle={toggleFavorite}
            />
          ))}
        </ul>
      )}
    </main>
  )
}

export default App
