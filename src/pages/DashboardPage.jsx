import { useEffect } from 'react'
import { Row, Col, Card, Badge, ListGroup, Button, Table } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPayments } from '../features/payments/paymentsSlice'

export default function DashboardPage() {
  const dispatch = useDispatch()
  const user = useSelector((state) => state.auth.user)
  const payments = useSelector((state) => state.payments.list)

  const isPremium = Number(user.is_premium) === 1

  useEffect(() => {
    dispatch(fetchPayments())
  }, [dispatch])

  return (
    <>
      <h1 className='mb-4'>Dashboard</h1>
      <Row>
        <Col lg={4} className='mb-4'>
          <Card>
            <Card.Body className='text-center'>
              <img src={user.avatar} alt={user.pseudo} width='120' height='120' className='rounded-circle border mb-3' />
              <h2>{user.pseudo}</h2>
              <Badge bg='secondary' className='me-1'>
                {Number(user.user_status_id) === 2 ? 'Organisateur' : 'Utilisateur'}
              </Badge>
              {isPremium && <Badge bg='warning' text='dark'>Premium</Badge>}
            </Card.Body>
            <ListGroup variant='flush'>
              <ListGroup.Item><strong>Nom :</strong> {user.firstname} {user.lastname}</ListGroup.Item>
              <ListGroup.Item><strong>Email :</strong> {user.email}</ListGroup.Item>
              <ListGroup.Item><strong>Date de naissance :</strong> {user.birthdate}</ListGroup.Item>
              <ListGroup.Item><strong>Adresse :</strong> {user.address}, {user.postal_code} {user.city}</ListGroup.Item>
              <ListGroup.Item><strong>Téléphone :</strong> {user.phone ? user.phone : 'Non renseigné'}</ListGroup.Item>
            </ListGroup>
          </Card>
        </Col>

        <Col lg={8}>
          {!isPremium && (
            <Card className='mb-4 border-warning'>
              <Card.Body>
                <Card.Title>Passez premium</Card.Title>
                <Card.Text>
                  Avec le compte premium, vous pouvez proposer vos compétences, ajouter des contacts
                  et échanger des messages avec les autres membres.
                </Card.Text>
                <Button as={Link} to='/premium' variant='warning'>Devenir premium</Button>
              </Card.Body>
            </Card>
          )}

          {isPremium && (
            <Row>
              <Col md={4} className='mb-4'>
                <Card className='h-100'>
                  <Card.Body>
                    <Card.Title>Mes compétences</Card.Title>
                    <Card.Text>Ajoutez et consultez vos compétences.</Card.Text>
                    <Button as={Link} to='/my-skills' variant='primary' size='sm'>Voir</Button>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={4} className='mb-4'>
                <Card className='h-100'>
                  <Card.Body>
                    <Card.Title>Mes contacts</Card.Title>
                    <Card.Text>Gérez vos contacts et vos demandes.</Card.Text>
                    <Button as={Link} to='/contacts' variant='primary' size='sm'>Voir</Button>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={4} className='mb-4'>
                <Card className='h-100'>
                  <Card.Body>
                    <Card.Title>Mes messages</Card.Title>
                    <Card.Text>Lisez les messages reçus et envoyés.</Card.Text>
                    <Button as={Link} to='/messages' variant='primary' size='sm'>Voir</Button>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          )}

          <h2 className='fs-4 mb-3'>Mes paiements</h2>
          {payments.length === 0 && <p>Aucun paiement pour le moment.</p>}
          {payments.length > 0 && (
            <Table striped bordered responsive>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Moyen de paiement</th>
                  <th>Montant</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((payment) => (
                  <tr key={payment.id}>
                    <td>{payment.created_at}</td>
                    <td>{payment.payment_method}</td>
                    <td>{payment.amount} €</td>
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
