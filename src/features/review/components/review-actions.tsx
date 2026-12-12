'use client'

import { useState } from 'react'
import { useDeleteReviews } from '../hooks'
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/shared/components/ui'
import { MoreHorizontal, Trash } from 'lucide-react'
import { ConfirmModal } from '@/shared/components/confirm-modal'

interface ReviewRowActionsProps {
  reviewId: string
}

export function ReviewRowActions({ reviewId }: ReviewRowActionsProps) {
  const { deleteReview, isLoadingDelete } = useDeleteReviews()
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)

  const handleDelete = () => {
    deleteReview(reviewId)
    setIsConfirmOpen(false)
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button variant='ghost' className='h-8 w-8 p-0'>
              <span className='sr-only'>Открыть меню</span>
              <MoreHorizontal className='h-4 w-4' />
            </Button>
          }
        />
        <DropdownMenuContent align='end'>
          <DropdownMenuGroup>
            <DropdownMenuLabel>Действия</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => setIsConfirmOpen(true)}
              disabled={isLoadingDelete}
              className='focus:text-red-600 cursor-pointer w-full'
            >
              <Trash className='mr-2 h-4 w-4' />
              Удалить
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      <ConfirmModal
        open={isConfirmOpen}
        onOpenChange={setIsConfirmOpen}
        onConfirm={handleDelete}
      />
    </>
  )
}
