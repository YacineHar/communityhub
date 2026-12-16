import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Modal, Form, Button, Alert } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { registerToEvent, resetEventMessage } from '../../features/events/eventsSlice'
import CardFields from '../payments/CardFields'

export default function EventRegisterModal({ event, onClose }) {
  const dispatch = useDispatch()
  const { actionError, registered } = useSelector((state) => state.events)

  const isPaid = event.price_type === 'payant'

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
    dispatch(resetEventMessage())
  }, [dispatch])

  const onSubmit = (data) => {
    dispatch(registerToEvent({
      event_id: Number(event.id),
      payment_method: data.payment_method
    }))
  }

  return (
    <Modal show={true} onHide={onClose} centered>
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Modal.Header closeButton>
          <Modal.Title>Inscription : {event.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {registered && <Alert variant='success'>Vous êtes bien inscrit ! Un mail de confirmation vous a été envoyé.</Alert>}
          {actionError && <Alert variant='danger'>{actionError}</Alert>}

          {!registered && isPaid && (
            <>
              <p>
                Prix : <strong>{event.price} €</strong>
                <br />
                <small className='text-muted'>
                  Le site reverse l'argent à l'organisateur et garde 10 % de frais ({(Number(event.price) * 0.1).toFixed(2)} €).
                </small>
              </p>
              <Form.Group className='mb-3'>
                <Form.Label>Moyen de paiement</Form.Label>
                <Form.Check type='radio' id='event-stripe' label='Carte bancaire (Stripe)' value='stripe' {...register('payment_method')} />
                <Form.Check type='radio' id='event-cheque' label='Chèque' value='cheque' {...register('payment_method')} />
              </Form.Group>
              {paymentMethod === 'stripe' && <CardFields register={register} errors={errors} />}
            </>
          )}

          {!registered && !isPaid && <p>Cet événement est gratuit. Confirmez-vous votre inscription ?</p>}
        </Modal.Body>
        <Modal.Footer>
          <Button variant='secondary' onClick={onClose}>Fermer</Button>
          {!registered && (
            <Button type='submit' variant='primary'>
              {isPaid ? `Payer ${event.price} €` : "Je m'inscris"}
            </Button>
          )}
        </Modal.Footer>
      </Form>
    </Modal>
  )
}
