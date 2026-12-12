import { Metadata } from 'next'
import { Favorites } from './favorites'

export const metadata: Metadata = {
  title: 'Избранное',
}

export default function FavoritesPage() {
  return <Favorites />
}
