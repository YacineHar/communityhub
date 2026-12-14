import { Row, Col, Button, Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function HomePage() {
  const token = useSelector((state) => state.auth.token)

  return (
    <>
      <div className='p-5 mb-5 bg-body-tertiary rounded-3 text-center'>
        <h1>Bienvenue sur CommunityHub</h1>
        <p className='lead'>
          La plateforme communautaire pour créer des événements, proposer vos compétences,
          échanger des messages et développer votre réseau.
        </p>
        {token ? (
          <Button as={Link} to='/dashboard' variant='primary'>Aller sur mon dashboard</Button>
        ) : (
          <>
            <Button as={Link} to='/register' variant='primary' className='me-2'>Créer un compte</Button>
            <Button as={Link} to='/login' variant='outline-primary'>Se connecter</Button>
          </>
        )}
      </div>

      <Row>
        <Col md={4} className='mb-4'>
          <Card className='h-100'>
            <Card.Body>
              <Card.Title>Proposez vos compétences</Card.Title>
              <Card.Text>Les membres premium peuvent mettre en avant leurs compétences avec un prix journalier.</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} className='mb-4'>
          <Card className='h-100'>
            <Card.Body>
              <Card.Title>Développez votre réseau</Card.Title>
              <Card.Text>Ajoutez d'autres membres à vos contacts et échangez des messages avec eux.</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} className='mb-4'>
          <Card className='h-100'>
            <Card.Body>
              <Card.Title>Participez aux événements</Card.Title>
              <Card.Text>Découvrez les événements de la communauté, en présentiel ou à distance.</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  )
}
