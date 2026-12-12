import {
  IFilterParams,
  IProductWithVariant,
} from '@/features/product/types/product.interface'

export interface ICatalog {
  title: string
  products: IProductWithVariant[]
  isLoading?: boolean
  isFetching?: boolean
  currentPage?: number
  totalPages?: number
  onPageChange?: (page: number) => void
  activeFilters?: IFilterParams
  onFilterChange?: (filters: IFilterParams) => void
  availableAttributes?: { name: string; values: string[] }[]
}
