import { Container, Nav, Navbar } from 'react-bootstrap'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logoutUser } from '../../features/auth/authSlice'

export default function MainNavbar() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const token = useSelector((state) => state.auth.token)
  const user = useSelector((state) => state.auth.user)

  const isPremium = user && Number(user.is_premium) === 1

  const handleLogout = () => {
    dispatch(logoutUser())
    navigate('/')
  }

  return (
    <Navbar expand='lg' sticky='top' className='navbar-custom'>
      <Container>
        <Navbar.Brand as={Link} to='/'>CommunityHub</Navbar.Brand>
        <Navbar.Toggle aria-controls='menu' />
        <Navbar.Collapse id='menu'>
          <Nav className='me-auto'>
            <Nav.Link as={NavLink} to='/' end>Accueil</Nav.Link>
            <Nav.Link as={NavLink} to='/events'>Événements</Nav.Link>
            <Nav.Link as={NavLink} to='/skills'>Compétences</Nav.Link>
            <Nav.Link as={NavLink} to='/contact'>Contact</Nav.Link>
          </Nav>
          <Nav>
            {!token && (
              <>
                <Nav.Link as={NavLink} to='/login'>Connexion</Nav.Link>
                <Nav.Link as={NavLink} to='/register'>Inscription</Nav.Link>
              </>
            )}
            {token && isPremium && (
              <>
                <Nav.Link as={NavLink} to='/my-skills'>Mes compétences</Nav.Link>
                <Nav.Link as={NavLink} to='/contacts'>Mes contacts</Nav.Link>
                <Nav.Link as={NavLink} to='/messages'>Mes messages</Nav.Link>
              </>
            )}
            {token && user && Number(user.user_status_id) === 3 && (
              <Nav.Link as={NavLink} to='/admin'>Administration</Nav.Link>
            )}
            {token && (
              <>
                <Nav.Link as={NavLink} to='/dashboard'>Dashboard</Nav.Link>
                <Nav.Link onClick={handleLogout}>Déconnexion</Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
