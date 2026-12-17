import { Container } from 'react-bootstrap'
import { Outlet } from 'react-router-dom'
import MainNavbar from './MainNavbar'

export default function AppLayout() {
  return (
    <div className='d-flex flex-column min-vh-100'>
      <MainNavbar />
      <Container as='main' className='py-5 flex-grow-1'>
        <Outlet />
      </Container>
      <footer className='footer py-4'>
        <Container className='d-flex flex-column flex-md-row justify-content-between'>
          <span>CommunityHub - 2026</span>
          <span>Créer, partager et se rencontrer.</span>
        </Container>
      </footer>
    </div>
  )
}
