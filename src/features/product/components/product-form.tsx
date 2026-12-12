'use client'

import { ISubcategory } from '@/features/subcategory/types/subcategory.interface'
import { IProduct, IProductInput } from '../types/product.interface'
import { useRouter } from 'next/navigation'
import { useCreateProduct } from '../hooks/use-create-product'
import { useUpdateProduct } from '../hooks/use-update-product'
import { useDeleteProduct } from '../hooks/use-delete-product'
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
  Textarea,
} from '@/shared/components/ui'
import { Trash } from 'lucide-react'
import { ImageUpload } from '@/shared/components/image-upload'

interface IProductFormProps {
  product?: IProduct
  subcategories: ISubcategory[]
}

export function ProductForm({ product, subcategories }: IProductFormProps) {
  const router = useRouter()
  const { createProduct, isLoadingCreate } = useCreateProduct()
  const { updateProduct, isLoadingUpdate } = useUpdateProduct()
  const { deleteProduct, isLoadingDelete } = useDeleteProduct()

  const title = product ? 'Изменить данные' : 'Создать товар'
  const description = product
    ? 'Изменить данные о товаре'
    : 'Добавить новый товар в магазин'
  const action = product ? 'Сохранить' : 'Создать'

  const isPending = isLoadingUpdate || isLoadingCreate || isLoadingDelete

  const form = useForm<IProductInput>({
    mode: 'onChange',
    values: {
      title: product?.title || '',
      description: product?.description || '',
      images: product?.images || [],
      subcategoryId: product?.subcategory?.id || '',
    },
  })

  const onSubmit: SubmitHandler<IProductInput> = (data) => {
    if (product) updateProduct(data)
    else createProduct(data)
  }

  const subcategoryItems = subcategories.map((subcategory) => ({
    value: subcategory.id,
    label: subcategory.title,
  }))

  return (
    <div className='p-6'>
      <div className='flex items-center justify-between'>
        <Heading title={title} description={description} />
        {product && (
          <ConfirmModal onConfirm={() => deleteProduct()} isPending={isPending}>
            <Button size='icon' disabled={isPending}>
              <Trash className='size-4' />
            </Button>
          </ConfirmModal>
        )}
      </div>
      <form
        id='form-product'
        onSubmit={form.handleSubmit(onSubmit)}
        className='space-y-6 h-full'
      >
        <FieldGroup>
          <Controller
            control={form.control}
            name='images'
            rules={{
              required: 'Загрузите картинку',
            }}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid} className='mt-4'>
                <FieldLabel htmlFor='product-image'>Картинки</FieldLabel>
                <ImageUpload
                  isDisabled={isPending}
                  onChange={field.onChange}
                  value={field.value}
                  folder='products'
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
                  <FieldLabel htmlFor='product-title'>
                    Название товара
                  </FieldLabel>
                  <Input
                    id='product-title'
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
              name='subcategoryId'
              rules={{
                required: 'Обязательное поле',
              }}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor='product-subcategory'>
                    Подкатегория
                  </FieldLabel>
                  <Select
                    items={subcategoryItems}
                    disabled={isPending || subcategories.length === 0}
                    onValueChange={field.onChange}
                    value={field.value}
                  >
                    <SelectTrigger id='product-subcategory'>
                      <SelectValue
                        placeholder={
                          subcategories.length === 0
                            ? 'Нет доступных подкатегорий'
                            : 'Выберите подкатегорию'
                        }
                      />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {subcategories.map((subcategory) => (
                          <SelectItem
                            key={subcategory.id}
                            value={subcategory.id}
                          >
                            {subcategory.title}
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
            <Controller
              control={form.control}
              name='description'
              rules={{
                required: 'Обязательное поле',
              }}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor='product-description'>
                    Описание товара
                  </FieldLabel>
                  <Textarea
                    id='product-description'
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
