import { useEffect, useState } from 'react'
import { Row, Col, Form, Alert, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchEvents } from '../features/events/eventsSlice'
import { fetchCategories } from '../features/categories/categoriesSlice'
import EventCard from '../components/events/EventCard'

export default function EventsPage() {
  const dispatch = useDispatch()
  const { list, loading, error } = useSelector((state) => state.events)
  const categories = useSelector((state) => state.categories.list)
  const user = useSelector((state) => state.auth.user)

  const [filters, setFilters] = useState({
    q: '',
    category_id: '',
    type: '',
    price_type: '',
    date_filter: ''
  })

  useEffect(() => {
    dispatch(fetchCategories())
  }, [dispatch])

  useEffect(() => {
    dispatch(fetchEvents(filters))
  }, [filters, dispatch])

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value })
  }

  return (
    <>
      <div className='d-flex justify-content-between align-items-center mb-4'>
        <h1 className='mb-0'>Événements</h1>
        {user && Number(user.is_premium) === 1 && (
          <Button as={Link} to='/events/new' variant='primary'>Proposer un événement</Button>
        )}
      </div>

      <Row className='border rounded p-3 mb-4 mx-0'>
        <Col md={4} className='mb-2'>
          <Form.Control type='text' name='q' placeholder='Rechercher...' value={filters.q} onChange={handleChange} />
        </Col>
        <Col md={2} className='mb-2'>
          <Form.Select name='category_id' value={filters.category_id} onChange={handleChange}>
            <option value=''>Catégories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </Form.Select>
        </Col>
        <Col md={2} className='mb-2'>
          <Form.Select name='type' value={filters.type} onChange={handleChange}>
            <option value=''>Type</option>
            <option value='presentiel'>Présentiel</option>
            <option value='distanciel'>Distanciel</option>
          </Form.Select>
        </Col>
        <Col md={2} className='mb-2'>
          <Form.Select name='price_type' value={filters.price_type} onChange={handleChange}>
            <option value=''>Prix</option>
            <option value='gratuit'>Gratuit</option>
            <option value='payant'>Payant</option>
          </Form.Select>
        </Col>
        <Col md={2} className='mb-2'>
          <Form.Select name='date_filter' value={filters.date_filter} onChange={handleChange}>
            <option value=''>Toutes les dates</option>
            <option value='upcoming'>À venir</option>
            <option value='past'>Passés</option>
          </Form.Select>
        </Col>
      </Row>

      {loading && <p>Chargement...</p>}
      {error && <Alert variant='danger'>{error}</Alert>}
      {!loading && list.length === 0 && <p>Aucun événement trouvé.</p>}

      <Row>
        {list.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </Row>
    </>
  )
}
