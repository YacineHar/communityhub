import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Form, Button, Alert, Row, Col } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { registerUser, resetAuthMessage } from '../features/auth/authSlice'

export default function RegisterPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error, registered } = useSelector((state) => state.auth)

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm()

  useEffect(() => {
    dispatch(resetAuthMessage())
  }, [dispatch])

  useEffect(() => {
    if (registered) {
      dispatch(resetAuthMessage())
      navigate('/login')
    }
  }, [registered, dispatch, navigate])

  const onSubmit = (data) => {
    let avatar = data.avatar
    if (!avatar) {
      avatar = `https://api.dicebear.com/9.x/avataaars/svg?seed=${data.pseudo}`
    }

    dispatch(registerUser({
      ...data,
      avatar: avatar,
      user_status_id: Number(data.user_status_id)
    }))
  }

  return (
    <Row className='justify-content-center'>
      <Col lg={8}>
        <h1 className='mb-4'>Inscription</h1>

        {error && <Alert variant='danger'>{error}</Alert>}

        <Form onSubmit={handleSubmit(onSubmit)} className='border p-3'>
          <Row>
            <Col md={6}>
              <Form.Group className='mb-3'>
                <Form.Label>Pseudo</Form.Label>
                <Form.Control
                  type='text'
                  {...register('pseudo', {
                    required: 'Le pseudo est obligatoire',
                    minLength: { value: 3, message: 'Minimum 3 caractères' }
                  })}
                  isInvalid={!!errors.pseudo}
                />
                <Form.Control.Feedback type='invalid'>{errors.pseudo?.message}</Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className='mb-3'>
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type='text'
                  {...register('email', {
                    required: "L'email est obligatoire",
                    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "L'email n'est pas valide" }
                  })}
                  isInvalid={!!errors.email}
                />
                <Form.Control.Feedback type='invalid'>{errors.email?.message}</Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className='mb-3'>
            <Form.Label>Mot de passe</Form.Label>
            <Form.Control
              type='password'
              {...register('password', {
                required: 'Le mot de passe est obligatoire',
                minLength: { value: 8, message: 'Minimum 8 caractères' }
              })}
              isInvalid={!!errors.password}
            />
            <Form.Control.Feedback type='invalid'>{errors.password?.message}</Form.Control.Feedback>
          </Form.Group>

          <Row>
            <Col md={6}>
              <Form.Group className='mb-3'>
                <Form.Label>Prénom</Form.Label>
                <Form.Control type='text' {...register('firstname', { required: 'Le prénom est obligatoire' })} isInvalid={!!errors.firstname} />
                <Form.Control.Feedback type='invalid'>{errors.firstname?.message}</Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className='mb-3'>
                <Form.Label>Nom</Form.Label>
                <Form.Control type='text' {...register('lastname', { required: 'Le nom est obligatoire' })} isInvalid={!!errors.lastname} />
                <Form.Control.Feedback type='invalid'>{errors.lastname?.message}</Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group className='mb-3'>
                <Form.Label>Date de naissance</Form.Label>
                <Form.Control type='date' {...register('birthdate', { required: 'La date de naissance est obligatoire' })} isInvalid={!!errors.birthdate} />
                <Form.Control.Feedback type='invalid'>{errors.birthdate?.message}</Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className='mb-3'>
                <Form.Label>Téléphone (optionnel)</Form.Label>
                <Form.Control
                  type='text'
                  {...register('phone', {
                    pattern: { value: /^[0-9]{10}$/, message: 'Le téléphone doit faire 10 chiffres' }
                  })}
                  isInvalid={!!errors.phone}
                />
                <Form.Control.Feedback type='invalid'>{errors.phone?.message}</Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className='mb-3'>
            <Form.Label>Adresse</Form.Label>
            <Form.Control type='text' {...register('address', { required: "L'adresse est obligatoire" })} isInvalid={!!errors.address} />
            <Form.Control.Feedback type='invalid'>{errors.address?.message}</Form.Control.Feedback>
          </Form.Group>

          <Row>
            <Col md={4}>
              <Form.Group className='mb-3'>
                <Form.Label>Code postal</Form.Label>
                <Form.Control
                  type='text'
                  {...register('postal_code', {
                    required: 'Le code postal est obligatoire',
                    pattern: { value: /^[0-9]{5}$/, message: 'Le code postal doit faire 5 chiffres' }
                  })}
                  isInvalid={!!errors.postal_code}
                />
                <Form.Control.Feedback type='invalid'>{errors.postal_code?.message}</Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={8}>
              <Form.Group className='mb-3'>
                <Form.Label>Ville</Form.Label>
                <Form.Control type='text' {...register('city', { required: 'La ville est obligatoire' })} isInvalid={!!errors.city} />
                <Form.Control.Feedback type='invalid'>{errors.city?.message}</Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group className='mb-3'>
                <Form.Label>Statut</Form.Label>
                <Form.Select {...register('user_status_id')}>
                  <option value='1'>Utilisateur</option>
                  <option value='2'>Organisateur</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className='mb-3'>
                <Form.Label>Avatar (optionnel)</Form.Label>
                <Form.Control type='text' placeholder='https://...' {...register('avatar')} />
                <Form.Text>Si vous ne mettez rien, un avatar sera créé automatiquement.</Form.Text>
              </Form.Group>
            </Col>
          </Row>

          <Button type='submit' variant='primary' disabled={loading}>
            {loading ? 'Inscription...' : "S'inscrire"}
          </Button>
        </Form>
      </Col>
    </Row>
  )
}
