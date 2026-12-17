import { Row, Col, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function HomePage() {
  const token = useSelector((state) => state.auth.token)

  return (
    <>
      <section className='hero'>
        <h1>Votre communauté.<br />Vos événements.</h1>
        <p>
          Créez des événements, proposez vos compétences et développez votre réseau
          avec les membres de CommunityHub.
        </p>
        {token ? (
          <Button as={Link} to='/dashboard' variant='primary' size='lg'>Mon dashboard</Button>
        ) : (
          <>
            <Button as={Link} to='/register' variant='primary' size='lg' className='me-2'>Commencer</Button>
            <Button as={Link} to='/events' variant='outline-primary' size='lg'>Voir les événements</Button>
          </>
        )}
      </section>

      <section className='section-grise mb-5'>
        <Row className='text-center'>
          <Col md={4} className='feature mb-4 mb-md-0'>
            <h3>Événements</h3>
            <p>Participez à des rencontres en présentiel ou à distance, gratuites ou payantes.</p>
            <Link to='/events'>Découvrir</Link>
          </Col>
          <Col md={4} className='feature mb-4 mb-md-0'>
            <h3>Compétences</h3>
            <p>Mettez en avant ce que vous savez faire et trouvez les bons profils.</p>
            <Link to='/skills'>Explorer</Link>
          </Col>
          <Col md={4} className='feature'>
            <h3>Réseau</h3>
            <p>Ajoutez des membres à vos contacts et échangez avec eux par message.</p>
            <Link to={token ? '/contacts' : '/register'}>Rejoindre</Link>
          </Col>
        </Row>
      </section>

      <section className='text-center py-5'>
        <h2 className='mb-3'>Passez premium.</h2>
        <p className='text-muted fs-5 mb-4'>Créez vos événements et accédez à toutes les fonctionnalités pour 19,99 €.</p>
        <Button as={Link} to={token ? '/premium' : '/register'} variant='primary'>En savoir plus</Button>
      </section>
    </>
  )
}
