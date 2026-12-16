import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Form, Button, Alert } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { createCategory, resetCategoryMessage } from '../../features/categories/categoriesSlice'

export default function CategoryForm() {
  const dispatch = useDispatch()
  const { error, created } = useSelector((state) => state.categories)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm()

  useEffect(() => {
    dispatch(resetCategoryMessage())
  }, [dispatch])

  useEffect(() => {
    if (created) {
      reset()
    }
  }, [created, reset])

  const onSubmit = (data) => {
    dispatch(createCategory(data))
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)} className='border p-3'>
      <h2 className='fs-5 mb-3'>Créer une catégorie</h2>
      {created && <Alert variant='success'>La catégorie a bien été créée.</Alert>}
      {error && <Alert variant='danger'>{error}</Alert>}
      <Form.Group className='mb-3'>
        <Form.Label>Nom</Form.Label>
        <Form.Control type='text' placeholder='Jeu de société' {...register('name', { required: 'Le nom est obligatoire' })} isInvalid={!!errors.name} />
        <Form.Control.Feedback type='invalid'>{errors.name?.message}</Form.Control.Feedback>
      </Form.Group>
      <Button type='submit' variant='primary'>Créer</Button>
    </Form>
  )
}
