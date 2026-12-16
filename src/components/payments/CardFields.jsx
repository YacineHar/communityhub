import { Form, Row, Col, Alert } from 'react-bootstrap'

export default function CardFields({ register, errors }) {
  return (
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
  )
}
