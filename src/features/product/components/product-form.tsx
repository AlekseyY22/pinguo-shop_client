'use client'

import { ISubcategory } from '@/features/subcategory/types/subcategory.interface'
import {
  IProduct,
  IProductImage,
  IProductInput,
} from '../types/product.interface'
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
import { useMemo } from 'react'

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

  // 1. Извлекаем уникальные цвета и ID атрибута "Цвет" из уже созданных вариантов товара
  const colorOptions = useMemo(() => {
    if (!product?.variants?.length) return []

    const optionsMap = new Map<string, { attributeId: string; value: string }>()

    product.variants.forEach((variant) => {
      variant.properties?.forEach((prop) => {
        if (prop.attribute.name.trim().toLowerCase() === 'цвет') {
          const normalized = prop.value.trim()
          if (!optionsMap.has(normalized.toLowerCase())) {
            optionsMap.set(normalized.toLowerCase(), {
              attributeId: prop.attributeId,
              value: normalized,
            })
          }
        }
      })
    })

    return Array.from(optionsMap.values())
  }, [product?.variants])

  // Элементы для Select привязки цвета
  const colorSelectItems = useMemo(
    () => [
      { value: 'NONE', label: 'Общее (для всех цветов)' },
      ...colorOptions.map((opt) => ({
        value: opt.value,
        label: `Цвет: ${opt.value}`,
      })),
    ],
    [colorOptions],
  )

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
    const payload: IProductInput = {
      ...data,
      images: data.images.map((img, index) => ({
        url: img.url,
        order: index,
        attributeId: img.attributeId || null,
        attributeValue: img.attributeValue || null,
      })),
    }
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
              validate: (val) =>
                (Array.isArray(val) && val.length > 0) || 'Загрузите картинку',
            }}
            render={({ field, fieldState }) => {
              const currentImages: IProductImage[] = field.value || []
              const urls = currentImages.map((img) => img.url)

              // Синхронизация при загрузке или удалении картинки через ImageUpload
              const handleUrlsChange = (newUrls: string[]) => {
                const updated: IProductImage[] = newUrls.map((url, index) => {
                  const existing = currentImages.find(
                    (item) => item.url === url,
                  )
                  return existing
                    ? { ...existing, order: index }
                    : {
                        url,
                        order: index,
                        attributeId: null,
                        attributeValue: null,
                      }
                })
                field.onChange(updated)
              }

              // Привязка цвета к конкретной картинке
              const handleColorChange = (
                url: string,
                selectedValue: string,
              ) => {
                const updated = currentImages.map((img) => {
                  if (img.url !== url) return img

                  if (selectedValue === 'NONE') {
                    return {
                      ...img,
                      attributeId: null,
                      attributeValue: null,
                    }
                  }

                  const matched = colorOptions.find(
                    (opt) => opt.value === selectedValue,
                  )
                  return {
                    ...img,
                    attributeId: matched?.attributeId || null,
                    attributeValue: matched?.value || null,
                  }
                })
                field.onChange(updated)
              }

              return (
                <Field data-invalid={fieldState.invalid} className='mt-4'>
                  <FieldLabel htmlFor='product-image'>Картинки</FieldLabel>

                  <ImageUpload
                    isDisabled={isPending}
                    onChange={handleUrlsChange}
                    value={urls}
                    folder='products'
                  />

                  {/* Блок привязки цвета (показывается, если есть фото и у товара созданы варианты с цветом) */}
                  {currentImages.length > 0 && colorOptions.length > 0 && (
                    <div className='mt-4 space-y-3 border rounded-lg p-4 bg-muted/20'>
                      <div className='text-sm font-medium'>
                        Привязка картинок к цвету варианта:
                      </div>
                      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3'>
                        {currentImages.map((img, idx) => (
                          <div
                            key={img.url}
                            className='flex items-center gap-3 p-2 border rounded-md bg-background'
                          >
                            <img
                              src={img.url}
                              alt={`Фото ${idx + 1}`}
                              className='w-12 h-12 object-cover rounded shrink-0 border'
                            />
                            <div className='flex-1 min-w-0'>
                              <div className='text-xs text-muted-foreground mb-1'>
                                Фото #{idx + 1}
                              </div>
                              <Select
                                items={colorSelectItems}
                                disabled={isPending}
                                value={img.attributeValue || 'NONE'}
                                onValueChange={(val) =>
                                  val && handleColorChange(img.url, val)
                                }
                              >
                                <SelectTrigger className='h-8 text-xs'>
                                  <SelectValue placeholder='Выберите цвет' />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectGroup>
                                    {colorSelectItems.map((item) => (
                                      <SelectItem
                                        key={item.value}
                                        value={item.value}
                                      >
                                        {item.label}
                                      </SelectItem>
                                    ))}
                                  </SelectGroup>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )
            }}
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
