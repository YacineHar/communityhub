import { useEffect } from 'react'
import { Row, Col, ListGroup, Table, Button } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCategories } from '../features/categories/categoriesSlice'
import { validateModeration, refuseModeration } from '../features/moderation/moderationSlice'
import CategoryForm from '../components/categories/CategoryForm'

export default function AdminPage() {
  const dispatch = useDispatch()
  const categories = useSelector((state) => state.categories.list)
  const moderations = useSelector((state) => state.moderation.list)

  const pending = moderations.filter((item) => item.status === 'pending')

  useEffect(() => {
    dispatch(fetchCategories())
  }, [dispatch])

  return (
    <>
      <h1 className='mb-4'>Administration</h1>
      <Row>
        <Col lg={4} className='mb-4'>
          <CategoryForm />
          <h2 className='fs-5 mt-4'>Catégories existantes</h2>
          {categories.length === 0 && <p>Aucune catégorie.</p>}
          <ListGroup>
            {categories.map((category) => (
              <ListGroup.Item key={category.id}>{category.name}</ListGroup.Item>
            ))}
          </ListGroup>
        </Col>

        <Col lg={8}>
          <h2 className='fs-5 mb-3'>Messages à modérer ({pending.length})</h2>
          {pending.length === 0 && <p>Aucune demande de modération.</p>}
          {pending.length > 0 && (
            <Table striped bordered responsive>
              <thead>
                <tr>
                  <th>Événement</th>
                  <th>Auteur</th>
                  <th>Message</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {pending.map((item) => (
                  <tr key={item.message.id}>
                    <td>{item.event_name}</td>
                    <td>{item.message.pseudo}</td>
                    <td>{item.message.message}</td>
                    <td>
                      <Button variant='danger' size='sm' className='me-1 mb-1' onClick={() => dispatch(validateModeration(item.message.id))}>
                        Supprimer
                      </Button>
                      <Button variant='outline-secondary' size='sm' className='mb-1' onClick={() => dispatch(refuseModeration(item.message.id))}>
                        Garder
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Col>
      </Row>
    </>
  )
}
