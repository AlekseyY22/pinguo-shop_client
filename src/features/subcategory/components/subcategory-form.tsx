'use client'

import { useRouter } from 'next/navigation'
import { ISubcategory, ISubcategoryInput } from '../types/subcategory.interface'
import {
  useCreateSubcategory,
  useUpdateSubcategory,
  useDeleteSubcategory,
} from '../hooks'
import { Controller, SubmitHandler, useForm } from 'react-hook-form'
import { Heading } from '@/shared/components/heading'
import { ConfirmModal } from '@/shared/components/confirm-modal'
import {
  Button,
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  Input,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui'
import { Trash } from 'lucide-react'
import { ImageUpload } from '@/shared/components/image-upload'
import { ICategory } from '@/features/category/types/category.interface'

interface ISubcategoryFormProps {
  subcategory?: ISubcategory
  categories: ICategory[]
}

export function SubcategoryForm({
  subcategory,
  categories,
}: ISubcategoryFormProps) {
  const router = useRouter()
  const { createSubcategory, isLoadingCreate } = useCreateSubcategory()
  const { updateSubcategory, isLoadingUpdate } = useUpdateSubcategory()
  const { deleteSubcategory, isLoadingDelete } = useDeleteSubcategory()

  const title = subcategory ? 'Изменить данные' : 'Создать подкатегорию'
  const description = subcategory
    ? 'Изменить данные о подкатегории'
    : 'Добавить новую подкатегорию'
  const action = subcategory ? 'Сохранить' : 'Создать'

  const isPending = isLoadingUpdate || isLoadingCreate || isLoadingDelete

  const form = useForm<ISubcategoryInput>({
    mode: 'onChange',
    values: {
      title: subcategory?.title || '',
      description: subcategory?.description || '',
      image: subcategory?.image || '',
      categoryId: subcategory?.category?.id || '',
    },
  })

  const onSubmit: SubmitHandler<ISubcategoryInput> = (data) => {
    if (subcategory) updateSubcategory(data)
    else createSubcategory(data)
  }

  const categoryItems = categories.map((category) => ({
    value: category.id,
    label: category.title,
  }))

  return (
    <div className='p-6'>
      <div className='flex items-center justify-between'>
        <Heading title={title} description={description} />
        {subcategory && (
          <ConfirmModal
            onConfirm={() => deleteSubcategory()}
            isPending={isPending}
          >
            <Button size='icon' disabled={isPending}>
              <Trash className='size-4' />
            </Button>
          </ConfirmModal>
        )}
      </div>
      <form
        id='form-subcategory'
        onSubmit={form.handleSubmit(onSubmit)}
        className='space-y-6 h-full'
      >
        <FieldGroup>
          <Controller
            control={form.control}
            name='image'
            rules={{
              required: 'Загрузите картинку',
            }}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className='mt-4'>
                <FieldLabel htmlFor='subcategory-image'>Картинки</FieldLabel>
                <ImageUpload
                  isDisabled={isPending}
                  onChange={field.onChange}
                  value={field.value}
                  folder='subcategories'
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <div className='grid sm:grid-cols-2 gap-4 mt-4'>
            <Controller
              control={form.control}
              name='title'
              rules={{
                required: 'Обязательное поле',
              }}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor='subcategory-title'>
                    Название подкатегории
                  </FieldLabel>
                  <Input
                    id='subcategory-title'
                    type='text'
                    placeholder='Введите название'
                    disabled={isPending}
                    {...field}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              control={form.control}
              name='description'
              rules={{
                required: 'Обязательное поле',
              }}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor='subcategory-description'>
                    Описание
                  </FieldLabel>
                  <Input
                    id='subcategory-description'
                    type='text'
                    placeholder='Введите описание'
                    disabled={isPending}
                    {...field}
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              control={form.control}
              name='categoryId'
              rules={{
                required: 'Обязательное поле',
              }}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor='subcategory-category'>
                    Категория
                  </FieldLabel>
                  <Select
                    items={categoryItems}
                    disabled={isPending || categories.length === 0}
                    onValueChange={field.onChange}
                    value={field.value}
                  >
                    <SelectTrigger id='subcategory-category'>
                      <SelectValue
                        placeholder={
                          categories.length === 0
                            ? 'Нет доступных категорий'
                            : 'Выберите категорию'
                        }
                      />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {categories.map((category) => (
                          <SelectItem key={category.id} value={category.id}>
                            {category.title}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>
        </FieldGroup>
        <div className='flex items-center gap-x-2'>
          <Button
            type='button'
            variant='outline'
            disabled={isPending}
            onClick={() => router.back()}
          >
            Отмена
          </Button>

          <Button
            type='submit'
            disabled={isPending}
            className='flex items-center gap-x-4'
          >
            {action}
          </Button>
        </div>
      </form>
    </div>
  )
}
