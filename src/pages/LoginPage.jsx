import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Form, Button, Alert, Row, Col } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { loginUser, resetAuthMessage } from '../features/auth/authSlice'

export default function LoginPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { token, loading, error } = useSelector((state) => state.auth)

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm()

  useEffect(() => {
    dispatch(resetAuthMessage())
  }, [dispatch])

  useEffect(() => {
    if (token) {
      navigate('/dashboard')
    }
  }, [token, navigate])

  const onSubmit = (data) => {
    dispatch(loginUser(data))
  }

  return (
    <Row className='justify-content-center'>
      <Col md={6} lg={5}>
        <h1 className='mb-4'>Connexion</h1>

        {error && <Alert variant='danger'>{error}</Alert>}

        <Form onSubmit={handleSubmit(onSubmit)} className='border p-3'>
          <Form.Group className='mb-3'>
            <Form.Label>Pseudo ou email</Form.Label>
            <Form.Control type='text' {...register('login', { required: 'Ce champ est obligatoire' })} isInvalid={!!errors.login} />
            <Form.Control.Feedback type='invalid'>{errors.login?.message}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group className='mb-3'>
            <Form.Label>Mot de passe</Form.Label>
            <Form.Control type='password' {...register('password', { required: 'Le mot de passe est obligatoire' })} isInvalid={!!errors.password} />
            <Form.Control.Feedback type='invalid'>{errors.password?.message}</Form.Control.Feedback>
          </Form.Group>

          <Button type='submit' variant='primary' disabled={loading}>
            {loading ? 'Connexion...' : 'Se connecter'}
          </Button>
        </Form>

        <p className='mt-3'>
          Pas encore de compte ? <Link to='/register'>Inscrivez-vous</Link>
        </p>
      </Col>
    </Row>
  )
}
