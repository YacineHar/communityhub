import { Container } from 'react-bootstrap'
import { Outlet } from 'react-router-dom'
import MainNavbar from './MainNavbar'

export default function AppLayout() {
  return (
    <div className='d-flex flex-column min-vh-100'>
      <MainNavbar />
      <Container as='main' className='py-4 flex-grow-1'>
        <Outlet />
      </Container>
      <footer className='bg-dark text-white text-center py-3'>
        CommunityHub - 2026
      </footer>
    </div>
  )
}
