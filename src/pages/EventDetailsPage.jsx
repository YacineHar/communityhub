import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Row, Col, Badge, Button, Alert, Card, Form, ListGroup } from 'react-bootstrap'
import { Link, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchEvent, fetchMyRegistrations, postEventMessage } from '../features/events/eventsSlice'
import { requestModeration } from '../features/moderation/moderationSlice'
import EventRegisterModal from '../components/events/EventRegisterModal'

export default function EventDetailsPage() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const { current: event, messages, myRegistrations, error, actionError } = useSelector((state) => state.events)
  const user = useSelector((state) => state.auth.user)
  const moderations = useSelector((state) => state.moderation.list)

  const [showModal, setShowModal] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm()

  useEffect(() => {
    dispatch(fetchEvent(id))
  }, [id, dispatch])

  useEffect(() => {
    if (user) {
      dispatch(fetchMyRegistrations())
    }
  }, [user, dispatch])

  if (error) {
    return (
      <div className='text-center'>
        <h1>Événement introuvable</h1>
        <Button as={Link} to='/events' variant='primary'>Retour aux événements</Button>
      </div>
    )
  }

  if (!event || Number(event.id) !== Number(id)) {
    return <p className='text-center'>Chargement...</p>
  }

  const isPremium = user && Number(user.is_premium) === 1
  const isOrganizer = user && Number(event.user_id) === Number(user.id)
  const isRegistered = myRegistrations.some((item) => Number(item.id) === Number(event.id))
  const participants = Number(event.participants_count)
  const isFull = participants >= Number(event.max_participants)

  const visibleMessages = messages.filter((message) => {
    return !moderations.some((item) => Number(item.message.id) === Number(message.id))
  })

  const onSubmit = (data) => {
    dispatch(postEventMessage({ event_id: Number(event.id), message: data.message }))
    reset()
  }

  const handleModeration = (message) => {
    dispatch(requestModeration({ message: message, event_id: event.id, event_name: event.name }))
  }

  return (
    <>
      <Button as={Link} to='/events' variant='outline-primary' className='mb-4'>Retour</Button>
      <Row>
        <Col md={6} className='mb-4'>
          {event.image ? (
            <img src={event.image} alt={event.name} className='img-fluid rounded' />
          ) : (
            <div className='bg-body-secondary text-muted rounded d-flex align-items-center justify-content-center' style={{ height: '300px' }}>
              {event.name}
            </div>
          )}
        </Col>
        <Col md={6}>
          <h1>{event.name}</h1>
          <p>
            <Badge bg='info' className='me-1'>{event.event_type}</Badge>
            {event.price_type === 'payant' ? (
              <Badge bg='warning' text='dark'>{event.price} €</Badge>
            ) : (
              <Badge bg='success'>Gratuit</Badge>
            )}
          </p>
          <ListGroup className='mb-3'>
            <ListGroup.Item><strong>Catégorie :</strong> {event.category_name}</ListGroup.Item>
            <ListGroup.Item><strong>Organisateur :</strong> {event.organizer_pseudo} ({event.organizer_likes_count} j'aime)</ListGroup.Item>
            <ListGroup.Item><strong>Début :</strong> {event.start_date.slice(0, 16)}</ListGroup.Item>
            <ListGroup.Item><strong>Fin :</strong> {event.end_date.slice(0, 16)}</ListGroup.Item>
            <ListGroup.Item><strong>Participants :</strong> {participants} / {event.max_participants}</ListGroup.Item>
          </ListGroup>
          <p>{event.introduction}</p>

          {isOrganizer && <Alert variant='secondary'>Vous êtes l'organisateur de cet événement.</Alert>}

          {!isOrganizer && isRegistered && <Alert variant='success'>Vous êtes inscrit à cet événement.</Alert>}

          {!isOrganizer && !isRegistered && isFull && (
            <Alert variant='warning'>Cet événement est complet, il n'y a plus de place.</Alert>
          )}

          {!isOrganizer && !isRegistered && !isFull && isPremium && (
            <Button variant='primary' onClick={() => setShowModal(true)}>S'inscrire</Button>
          )}

          {!isOrganizer && !isFull && !isPremium && (
            <p>
              <Link to={user ? '/premium' : '/login'}>Passez premium</Link> pour vous inscrire aux événements.
            </p>
          )}
        </Col>
      </Row>

      <h2 className='fs-4 mt-4 mb-3'>Messages ({visibleMessages.length})</h2>

      {visibleMessages.length === 0 && <p>Aucun message pour le moment.</p>}

      {visibleMessages.map((message) => (
        <Card key={message.id} className='mb-2'>
          <Card.Body>
            <div className='d-flex align-items-center mb-1'>
              {message.avatar && (
                <img src={message.avatar} alt={message.pseudo} width='32' height='32' className='rounded-circle border me-2' />
              )}
              <strong>{message.pseudo}</strong>
              <small className='text-muted ms-auto'>{message.created_at}</small>
            </div>
            <Card.Text className='mb-1'>{message.message}</Card.Text>
            {isOrganizer && (
              <Button variant='outline-danger' size='sm' onClick={() => handleModeration(message)}>
                Demander la suppression
              </Button>
            )}
          </Card.Body>
        </Card>
      ))}

      {user ? (
        <Form onSubmit={handleSubmit(onSubmit)} className='border p-3 mt-3'>
          <h3 className='fs-5'>Laisser un message</h3>
          {actionError && !showModal && <Alert variant='danger'>{actionError}</Alert>}
          <Form.Group className='mb-3'>
            <Form.Control as='textarea' rows={3} {...register('message', { required: 'Le message est obligatoire' })} isInvalid={!!errors.message} />
            <Form.Control.Feedback type='invalid'>{errors.message?.message}</Form.Control.Feedback>
          </Form.Group>
          <Button type='submit' variant='primary'>Envoyer</Button>
        </Form>
      ) : (
        <p className='mt-3'><Link to='/login'>Connectez-vous</Link> pour laisser un message.</p>
      )}

      {showModal && <EventRegisterModal event={event} onClose={() => setShowModal(false)} />}
    </>
  )
}
