import { useGetStatistics } from '../../hooks/use-get-statistics'
import { MainStatisticsItem } from './main-statistics-item'
import { MainStatisticsItemSkeleton } from './main-statistics-sskeleton'

export function MainStatistics() {
  const { main } = useGetStatistics()

  return (
    <div className='mt-3 grid grid-cols-1 gap-4 gap-x-8 transition-all sm:grid-cols-2 xl:grid-cols-3'>
      {main?.length ? (
        main.map((item) => <MainStatisticsItem key={item.id} item={item} />)
      ) : (
        <>
          {Array.from({ length: 3 }).map((_, index) => (
            <MainStatisticsItemSkeleton key={index} />
          ))}
        </>
      )}
    </div>
  )
}
