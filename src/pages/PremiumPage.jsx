import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Form, Button, Alert, Row, Col, Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { goPremium, resetPayment } from '../features/payments/paymentsSlice'
import CardFields from '../components/payments/CardFields'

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

          {paymentMethod === 'stripe' && <CardFields register={register} errors={errors} />}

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
