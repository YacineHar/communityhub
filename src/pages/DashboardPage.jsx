import { useEffect } from 'react'
import { Row, Col, Card, Badge, ListGroup, Button, Table, Alert } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPayments, requestPayout } from '../features/payments/paymentsSlice'
import { fetchDashboardEvents } from '../features/events/eventsSlice'
import { likeUser } from '../features/users/usersSlice'

export default function DashboardPage() {
  const dispatch = useDispatch()
  const user = useSelector((state) => state.auth.user)
  const payments = useSelector((state) => state.payments.list)
  const payoutDate = useSelector((state) => state.payments.payoutDate)
  const dashboard = useSelector((state) => state.events.dashboard)
  const { liked, likeError } = useSelector((state) => state.users)

  const isPremium = Number(user.is_premium) === 1

  useEffect(() => {
    dispatch(fetchPayments())
    if (isPremium) {
      dispatch(fetchDashboardEvents())
    }
  }, [dispatch, isPremium])

  const myEvents = [...dashboard.myUpcoming, ...dashboard.myPast]

  let totalParticipants = 0
  let totalMoney = 0

  myEvents.forEach((event) => {
    const participants = Number(event.participants_count)
    totalParticipants += participants
    if (event.price_type === 'payant') {
      totalMoney += participants * Number(event.price)
    }
  })

  const commission = totalMoney * 0.1
  const earnings = totalMoney - commission

  const showEvents = (events, emptyText, canLike) => {
    if (events.length === 0) {
      return <p className='text-muted'>{emptyText}</p>
    }

    return (
      <ListGroup className='mb-3'>
        {events.map((event) => (
          <ListGroup.Item key={event.id} className='d-flex justify-content-between align-items-center'>
            <div>
              <Link to={`/events/${event.id}`}>{event.name}</Link>
              <br />
              <small className='text-muted'>{event.start_date.slice(0, 16)}</small>
            </div>
            {canLike && (
              <Button
                variant='outline-success'
                size='sm'
                disabled={liked.includes(Number(event.user_id))}
                onClick={() => dispatch(likeUser(Number(event.user_id)))}
              >
                {liked.includes(Number(event.user_id)) ? 'Merci !' : "J'aime l'organisateur"}
              </Button>
            )}
          </ListGroup.Item>
        ))}
      </ListGroup>
    )
  }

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
              <ListGroup.Item><strong>J'aime reçus :</strong> {user.likes_count}</ListGroup.Item>
            </ListGroup>
          </Card>

          {isPremium && (
            <Card className='mt-4'>
              <Card.Body>
                <Card.Title>Mes gains</Card.Title>
                <ListGroup variant='flush' className='mb-3'>
                  <ListGroup.Item><strong>Événements créés :</strong> {myEvents.length}</ListGroup.Item>
                  <ListGroup.Item><strong>Participants :</strong> {totalParticipants}</ListGroup.Item>
                  <ListGroup.Item><strong>Total des inscriptions :</strong> {totalMoney.toFixed(2)} €</ListGroup.Item>
                  <ListGroup.Item><strong>Frais du site (10 %) :</strong> {commission.toFixed(2)} €</ListGroup.Item>
                  <ListGroup.Item><strong>Argent généré :</strong> {earnings.toFixed(2)} €</ListGroup.Item>
                </ListGroup>
                {payoutDate ? (
                  <Alert variant='success' className='mb-0'>Demande de paiement envoyée le {payoutDate}.</Alert>
                ) : (
                  <Button variant='success' disabled={earnings === 0} onClick={() => dispatch(requestPayout())}>
                    Demander le paiement
                  </Button>
                )}
              </Card.Body>
            </Card>
          )}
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

          {isPremium && (
            <>
              {likeError && <Alert variant='danger'>{likeError}</Alert>}
              <Row>
                <Col md={6}>
                  <h2 className='fs-5 mb-3'>Mes inscriptions en cours</h2>
                  {showEvents(dashboard.regUpcoming, 'Aucune inscription en cours.', false)}
                  <h2 className='fs-5 mb-3'>Mes inscriptions passées</h2>
                  {showEvents(dashboard.regPast, 'Aucune inscription passée.', true)}
                </Col>
                <Col md={6}>
                  <h2 className='fs-5 mb-3'>Mes événements en cours</h2>
                  {showEvents(dashboard.myUpcoming, 'Aucun événement en cours.', false)}
                  <h2 className='fs-5 mb-3'>Mes événements passés</h2>
                  {showEvents(dashboard.myPast, 'Aucun événement passé.', false)}
                </Col>
              </Row>
            </>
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
