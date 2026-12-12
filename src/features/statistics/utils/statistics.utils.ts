import {
  Album,
  DollarSign,
  FolderKanban,
  LucideIcon,
  SquareMenu,
  Star,
  Users,
} from 'lucide-react'

export function getIcon(id: number): LucideIcon {
  switch (id) {
    case 1:
    default:
      return Album
    case 2:
      return SquareMenu
    case 3:
      return FolderKanban
    case 4:
      return Users
    case 5:
      return DollarSign
    case 6:
      return Star
  }
}
