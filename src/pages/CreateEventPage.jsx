import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Form, Button, Alert, Row, Col } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { createEvent, resetEventMessage } from '../features/events/eventsSlice'
import { fetchCategories } from '../features/categories/categoriesSlice'

export default function CreateEventPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const categories = useSelector((state) => state.categories.list)
  const { actionError, created } = useSelector((state) => state.events)

  const {
    register,
    handleSubmit,
    watch,
    getValues,
    formState: { errors }
  } = useForm({
    defaultValues: { event_type: 'presentiel', price_type: 'gratuit' }
  })

  const priceType = watch('price_type')

  useEffect(() => {
    dispatch(resetEventMessage())
    dispatch(fetchCategories())
  }, [dispatch])

  useEffect(() => {
    if (created) {
      dispatch(resetEventMessage())
      navigate('/events')
    }
  }, [created, dispatch, navigate])

  const checkEndDate = (value) => {
    const start = getValues('start_date')
    if (!start) {
      return true
    }
    if (value.slice(0, 10) === start.slice(0, 10)) {
      return 'La date de fin ne peut pas être le même jour que la date de début'
    }
    if (value < start) {
      return 'La date de fin doit être après la date de début'
    }
    return true
  }

  const onSubmit = (data) => {
    dispatch(createEvent({
      event_category_id: Number(data.event_category_id),
      name: data.name,
      event_type: data.event_type,
      price_type: data.price_type,
      price: data.price_type === 'payant' ? Number(data.price) : 0,
      max_participants: Number(data.max_participants),
      start_date: data.start_date.replace('T', ' ') + ':00',
      end_date: data.end_date.replace('T', ' ') + ':00',
      image: data.image,
      introduction: data.introduction
    }))
  }

  return (
    <Row className='justify-content-center'>
      <Col lg={8}>
        <h1 className='mb-4'>Proposer un événement</h1>

        {actionError && <Alert variant='danger'>{actionError}</Alert>}
        {categories.length === 0 && (
          <Alert variant='warning'>Aucune catégorie pour le moment, un admin doit en créer une.</Alert>
        )}

        <Form onSubmit={handleSubmit(onSubmit)} className='border p-3'>
          <Row>
            <Col md={8}>
              <Form.Group className='mb-3'>
                <Form.Label>Nom</Form.Label>
                <Form.Control type='text' {...register('name', { required: 'Le nom est obligatoire' })} isInvalid={!!errors.name} />
                <Form.Control.Feedback type='invalid'>{errors.name?.message}</Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group className='mb-3'>
                <Form.Label>Catégorie</Form.Label>
                <Form.Select {...register('event_category_id', { required: 'La catégorie est obligatoire' })} isInvalid={!!errors.event_category_id}>
                  <option value=''>Choisir</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>{category.name}</option>
                  ))}
                </Form.Select>
                <Form.Control.Feedback type='invalid'>{errors.event_category_id?.message}</Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group className='mb-3'>
                <Form.Label>Type</Form.Label>
                <Form.Check type='radio' id='presentiel' label='Présentiel' value='presentiel' {...register('event_type')} />
                <Form.Check type='radio' id='distanciel' label='Distanciel' value='distanciel' {...register('event_type')} />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className='mb-3'>
                <Form.Label>Prix</Form.Label>
                <Form.Check type='radio' id='gratuit' label='Gratuit' value='gratuit' {...register('price_type')} />
                <Form.Check type='radio' id='payant' label='Payant' value='payant' {...register('price_type')} />
              </Form.Group>
            </Col>
          </Row>

          <Row>
            {priceType === 'payant' && (
              <Col md={6}>
                <Form.Group className='mb-3'>
                  <Form.Label>Prix (€)</Form.Label>
                  <Form.Control
                    type='number'
                    step='0.01'
                    {...register('price', {
                      required: 'Le prix est obligatoire',
                      min: { value: 1, message: 'Le prix doit être positif' }
                    })}
                    isInvalid={!!errors.price}
                  />
                  <Form.Control.Feedback type='invalid'>{errors.price?.message}</Form.Control.Feedback>
                </Form.Group>
              </Col>
            )}
            <Col md={6}>
              <Form.Group className='mb-3'>
                <Form.Label>Nombre maximum de participants</Form.Label>
                <Form.Control
                  type='number'
                  {...register('max_participants', {
                    required: 'Le nombre de participants est obligatoire',
                    min: { value: 1, message: 'Minimum 1 participant' }
                  })}
                  isInvalid={!!errors.max_participants}
                />
                <Form.Control.Feedback type='invalid'>{errors.max_participants?.message}</Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group className='mb-3'>
                <Form.Label>Date de début</Form.Label>
                <Form.Control type='datetime-local' {...register('start_date', { required: 'La date de début est obligatoire' })} isInvalid={!!errors.start_date} />
                <Form.Control.Feedback type='invalid'>{errors.start_date?.message}</Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className='mb-3'>
                <Form.Label>Date de fin</Form.Label>
                <Form.Control
                  type='datetime-local'
                  {...register('end_date', {
                    required: 'La date de fin est obligatoire',
                    validate: checkEndDate
                  })}
                  isInvalid={!!errors.end_date}
                />
                <Form.Control.Feedback type='invalid'>{errors.end_date?.message}</Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className='mb-3'>
            <Form.Label>Image (optionnel)</Form.Label>
            <Form.Control type='text' placeholder='https://...' {...register('image')} />
          </Form.Group>

          <Form.Group className='mb-3'>
            <Form.Label>Introduction</Form.Label>
            <Form.Control as='textarea' rows={4} {...register('introduction', { required: "L'introduction est obligatoire" })} isInvalid={!!errors.introduction} />
            <Form.Control.Feedback type='invalid'>{errors.introduction?.message}</Form.Control.Feedback>
          </Form.Group>

          <Button type='submit' variant='primary'>Créer l'événement</Button>
        </Form>
      </Col>
    </Row>
  )
}
