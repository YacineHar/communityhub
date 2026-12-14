import { useEffect, useState } from 'react'
import { Row, Col, Card, Form, ButtonGroup, Button } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { fetchReceivedMessages, fetchSentMessages } from '../features/messages/messagesSlice'
import { fetchUsers } from '../features/users/usersSlice'

export default function MessagesPage() {
  const dispatch = useDispatch()
  const { received, sent } = useSelector((state) => state.messages)
  const users = useSelector((state) => state.users.list)

  const [type, setType] = useState('received')
  const [userFilter, setUserFilter] = useState('')
  const [search, setSearch] = useState('')

  useEffect(() => {
    dispatch(fetchReceivedMessages())
    dispatch(fetchSentMessages())
    dispatch(fetchUsers())
  }, [dispatch])

  const getPseudo = (id) => {
    const found = users.find((item) => Number(item.id) === Number(id))
    return found ? found.pseudo : 'Membre ' + id
  }

  const messages = type === 'received' ? received : sent

  const filtered = messages.filter((item) => {
    const otherId = type === 'received' ? item.sender_id : item.receiver_id
    const userOk = userFilter === '' || Number(otherId) === Number(userFilter)
    const searchOk = item.message.toLowerCase().includes(search.toLowerCase())
    return userOk && searchOk
  })

  const people = []
  messages.forEach((item) => {
    const otherId = type === 'received' ? item.sender_id : item.receiver_id
    if (!people.includes(otherId)) {
      people.push(otherId)
    }
  })

  const changeType = (newType) => {
    setType(newType)
    setUserFilter('')
  }

  return (
    <>
      <h1 className='mb-4'>Mes messages</h1>

      <ButtonGroup className='mb-3'>
        <Button variant={type === 'received' ? 'primary' : 'outline-primary'} onClick={() => changeType('received')}>
          Reçus ({received.length})
        </Button>
        <Button variant={type === 'sent' ? 'primary' : 'outline-primary'} onClick={() => changeType('sent')}>
          Envoyés ({sent.length})
        </Button>
      </ButtonGroup>

      <Row className='mb-4'>
        <Col md={6} className='mb-2'>
          <Form.Select value={userFilter} onChange={(e) => setUserFilter(e.target.value)}>
            <option value=''>Tous les membres</option>
            {people.map((id) => (
              <option key={id} value={id}>{getPseudo(id)}</option>
            ))}
          </Form.Select>
        </Col>
        <Col md={6}>
          <Form.Control
            type='text'
            placeholder='Rechercher dans les messages...'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Col>
      </Row>

      {filtered.length === 0 && <p>Aucun message.</p>}

      {filtered.map((item) => (
        <Card key={item.id} className='mb-2'>
          <Card.Body>
            <div className='d-flex mb-1'>
              <strong>
                {type === 'received' ? 'De ' + getPseudo(item.sender_id) : 'À ' + getPseudo(item.receiver_id)}
              </strong>
              <small className='text-muted ms-auto'>{item.created_at}</small>
            </div>
            <Card.Text>{item.message}</Card.Text>
          </Card.Body>
        </Card>
      ))}
    </>
  )
}
