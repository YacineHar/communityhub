import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Form, Button, Alert, Row, Col, Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { goPremium, resetPayment } from '../features/payments/paymentsSlice'

const PRIX = 19.99

export default function PremiumPage() {
  const dispatch = useDispatch()
  const user = useSelector((state) => state.auth.user)
  const { loading, error, success } = useSelector((state) => state.payments)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm({
    defaultValues: { payment_method: 'stripe' }
  })

  const paymentMethod = watch('payment_method')

  useEffect(() => {
    dispatch(resetPayment())
  }, [dispatch])

  const onSubmit = (data) => {
    dispatch(goPremium({
      payment_method: data.payment_method,
      amount: PRIX
    }))
  }

  if (Number(user.is_premium) === 1 || success) {
    return (
      <div className='text-center'>
        <h1 className='mb-3'>Vous êtes premium !</h1>
        <p>Vous avez maintenant accès à toutes les fonctionnalités de CommunityHub.</p>
        <Button as={Link} to='/dashboard' variant='primary'>Retour au dashboard</Button>
      </div>
    )
  }

  return (
    <Row className='justify-content-center'>
      <Col md={8} lg={6}>
        <h1 className='mb-4'>Passer premium</h1>

        <Card className='mb-4'>
          <Card.Body>
            <Card.Title>Abonnement premium : {PRIX} €</Card.Title>
            <ul className='mb-0'>
              <li>Proposer vos compétences</li>
              <li>Ajouter des contacts</li>
              <li>Envoyer et recevoir des messages</li>
            </ul>
          </Card.Body>
        </Card>

        {error && <Alert variant='danger'>{error}</Alert>}

        <Form onSubmit={handleSubmit(onSubmit)} className='border p-3'>
          <Form.Group className='mb-3'>
            <Form.Label>Moyen de paiement</Form.Label>
            <Form.Check type='radio' id='stripe' label='Carte bancaire (Stripe)' value='stripe' {...register('payment_method')} />
            <Form.Check type='radio' id='cheque' label='Chèque' value='cheque' {...register('payment_method')} />
          </Form.Group>

          {paymentMethod === 'stripe' && (
            <>
              <Alert variant='info'>
                Paiement simulé : aucune carte n'est débitée. Vous pouvez utiliser 4242424242424242.
              </Alert>
              <Form.Group className='mb-3'>
                <Form.Label>Numéro de carte</Form.Label>
                <Form.Control
                  type='text'
                  placeholder='4242424242424242'
                  {...register('card', {
                    required: 'Le numéro de carte est obligatoire',
                    pattern: { value: /^[0-9]{16}$/, message: 'Le numéro doit faire 16 chiffres' }
                  })}
                  isInvalid={!!errors.card}
                />
                <Form.Control.Feedback type='invalid'>{errors.card?.message}</Form.Control.Feedback>
              </Form.Group>
              <Row>
                <Col>
                  <Form.Group className='mb-3'>
                    <Form.Label>Expiration</Form.Label>
                    <Form.Control
                      type='text'
                      placeholder='12/28'
                      {...register('expiration', {
                        required: "La date d'expiration est obligatoire",
                        pattern: { value: /^[0-9]{2}\/[0-9]{2}$/, message: 'Format MM/AA' }
                      })}
                      isInvalid={!!errors.expiration}
                    />
                    <Form.Control.Feedback type='invalid'>{errors.expiration?.message}</Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col>
                  <Form.Group className='mb-3'>
                    <Form.Label>CVC</Form.Label>
                    <Form.Control
                      type='text'
                      placeholder='123'
                      {...register('cvc', {
                        required: 'Le CVC est obligatoire',
                        pattern: { value: /^[0-9]{3}$/, message: '3 chiffres' }
                      })}
                      isInvalid={!!errors.cvc}
                    />
                    <Form.Control.Feedback type='invalid'>{errors.cvc?.message}</Form.Control.Feedback>
                  </Form.Group>
                </Col>
              </Row>
            </>
          )}

          {paymentMethod === 'cheque' && (
            <Alert variant='info'>Votre compte sera passé premium à la réception du chèque.</Alert>
          )}

          <Button type='submit' variant='warning' disabled={loading}>
            {loading ? 'Paiement...' : `Payer ${PRIX} €`}
          </Button>
        </Form>
      </Col>
    </Row>
  )
}
