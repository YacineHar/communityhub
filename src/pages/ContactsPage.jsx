import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Row, Col, ListGroup, Button, Alert, Form, Card } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { fetchContacts, sendContactRequest, acceptContact } from '../features/contacts/contactsSlice'
import { fetchUsers } from '../features/users/usersSlice'
import { sendMessage, resetMessage } from '../features/messages/messagesSlice'

export default function ContactsPage() {
  const dispatch = useDispatch()
  const user = useSelector((state) => state.auth.user)
  const contacts = useSelector((state) => state.contacts.list)
  const contactError = useSelector((state) => state.contacts.error)
  const users = useSelector((state) => state.users.list)
  const messageError = useSelector((state) => state.messages.error)
  const messageSuccess = useSelector((state) => state.messages.success)

  const [selectedUser, setSelectedUser] = useState(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm()

  useEffect(() => {
    dispatch(fetchContacts())
    dispatch(fetchUsers())
  }, [dispatch])

  useEffect(() => {
    if (messageSuccess) {
      reset()
    }
  }, [messageSuccess, reset])

  const myId = Number(user.id)

  const getOtherId = (contact) => {
    if (Number(contact.sender_id) === myId) {
      return Number(contact.receiver_id)
    }
    return Number(contact.sender_id)
  }

  const getUser = (id) => {
    return users.find((item) => Number(item.id) === id)
  }

  const accepted = contacts.filter((contact) => contact.status === 'accepted')
  const received = contacts.filter((contact) => contact.status !== 'accepted' && Number(contact.receiver_id) === myId)
  const sent = contacts.filter((contact) => contact.status !== 'accepted' && Number(contact.sender_id) === myId)

  const others = users.filter((item) => {
    const id = Number(item.id)
    if (id === myId) {
      return false
    }
    return !contacts.some((contact) => getOtherId(contact) === id)
  })

  const openMessage = (other) => {
    dispatch(resetMessage())
    reset()
    setSelectedUser(other)
  }

  const onSubmit = (data) => {
    dispatch(sendMessage({
      receiver_id: Number(selectedUser.id),
      message: data.message
    }))
  }

  return (
    <>
      <h1 className='mb-4'>Mes contacts</h1>
      {contactError && <Alert variant='danger'>{contactError}</Alert>}

      <Row>
        <Col lg={6} className='mb-4'>
          <h2 className='fs-4 mb-3'>Mes contacts ({accepted.length})</h2>
          {accepted.length === 0 && <p>Vous n'avez pas encore de contact.</p>}
          <ListGroup className='mb-4'>
            {accepted.map((contact) => {
              const other = getUser(getOtherId(contact))
              if (!other) {
                return null
              }
              return (
                <ListGroup.Item
                  key={contact.id}
                  action
                  active={selectedUser && Number(selectedUser.id) === Number(other.id)}
                  onClick={() => openMessage(other)}
                  className='d-flex align-items-center'
                >
                  <img src={other.avatar} alt={other.pseudo} width='40' height='40' className='rounded-circle border me-2' />
                  {other.pseudo}
                </ListGroup.Item>
              )
            })}
          </ListGroup>

          {selectedUser && (
            <Card>
              <Card.Body>
                <Card.Title>Message à {selectedUser.pseudo}</Card.Title>
                {messageSuccess && <Alert variant='success'>Message envoyé !</Alert>}
                {messageError && <Alert variant='danger'>{messageError}</Alert>}
                <Form onSubmit={handleSubmit(onSubmit)}>
                  <Form.Group className='mb-3'>
                    <Form.Control
                      as='textarea'
                      rows={3}
                      placeholder='Votre message...'
                      {...register('message', { required: 'Le message est obligatoire' })}
                      isInvalid={!!errors.message}
                    />
                    <Form.Control.Feedback type='invalid'>{errors.message?.message}</Form.Control.Feedback>
                  </Form.Group>
                  <Button type='submit' variant='primary' className='me-2'>Envoyer</Button>
                  <Button variant='secondary' onClick={() => setSelectedUser(null)}>Fermer</Button>
                </Form>
              </Card.Body>
            </Card>
          )}
        </Col>

        <Col lg={6}>
          <h2 className='fs-4 mb-3'>Demandes reçues</h2>
          {received.length === 0 && <p>Aucune demande en attente.</p>}
          <ListGroup className='mb-4'>
            {received.map((contact) => {
              const other = getUser(getOtherId(contact))
              return (
                <ListGroup.Item key={contact.id} className='d-flex justify-content-between align-items-center'>
                  {other ? other.pseudo : 'Membre ' + getOtherId(contact)}
                  <Button variant='success' size='sm' onClick={() => dispatch(acceptContact(contact.id))}>Accepter</Button>
                </ListGroup.Item>
              )
            })}
          </ListGroup>

          <h2 className='fs-4 mb-3'>Demandes envoyées</h2>
          {sent.length === 0 && <p>Aucune demande envoyée.</p>}
          <ListGroup className='mb-4'>
            {sent.map((contact) => {
              const other = getUser(getOtherId(contact))
              return (
                <ListGroup.Item key={contact.id} className='d-flex justify-content-between'>
                  {other ? other.pseudo : 'Membre ' + getOtherId(contact)}
                  <small className='text-muted'>En attente</small>
                </ListGroup.Item>
              )
            })}
          </ListGroup>

          <h2 className='fs-4 mb-3'>Autres membres</h2>
          {others.length === 0 && <p>Aucun autre membre.</p>}
          <ListGroup>
            {others.map((other) => (
              <ListGroup.Item key={other.id} className='d-flex justify-content-between align-items-center'>
                <span>
                  <img src={other.avatar} alt={other.pseudo} width='32' height='32' className='rounded-circle border me-2' />
                  {other.pseudo}
                </span>
                <Button variant='outline-primary' size='sm' onClick={() => dispatch(sendContactRequest(Number(other.id)))}>
                  Ajouter
                </Button>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Col>
      </Row>
    </>
  )
}
