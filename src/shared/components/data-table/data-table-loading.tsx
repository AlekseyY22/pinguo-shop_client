import { FC } from 'react'
import { Loading } from '../loading'
import { Card, CardContent, Skeleton } from '../ui'

export const DataTableLoading: FC = () => {
  return (
    <div className='mx-auto w-full'>
      <Skeleton className='h-8 w-48' />
      <Skeleton className='h-8 w-72 mt-6' />
      <Card className='mt-6'>
        <CardContent>
          <div className='h-130 w-full flex items-center justify-center'>
            <Loading />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
