import { Card, Col, Badge, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

export default function EventCard({ event }) {
  return (
    <Col sm={6} lg={4} className='mb-4'>
      <Card className='h-100 shadow-sm'>
        {event.image ? (
          <Card.Img variant='top' src={event.image} alt={event.name} style={{ height: '180px', objectFit: 'cover' }} />
        ) : (
          <div className='bg-body-secondary text-muted d-flex align-items-center justify-content-center' style={{ height: '180px' }}>
            {event.name}
          </div>
        )}
        <Card.Body className='d-flex flex-column'>
          <div className='mb-2'>
            <Badge bg='info' className='me-1'>{event.event_type}</Badge>
            {event.price_type === 'payant' ? (
              <Badge bg='warning' text='dark'>{event.price} €</Badge>
            ) : (
              <Badge bg='success'>Gratuit</Badge>
            )}
          </div>
          <Card.Title>{event.name}</Card.Title>
          <Card.Text className='text-muted mb-2'>
            {event.category_name} - le {event.start_date.slice(0, 16)}
            <br />
            Organisé par {event.organizer_pseudo}
          </Card.Text>
          <Card.Text>{event.introduction}</Card.Text>
          <Button as={Link} to={`/events/${event.id}`} variant='primary' className='mt-auto'>Voir l'événement</Button>
        </Card.Body>
      </Card>
    </Col>
  )
}
