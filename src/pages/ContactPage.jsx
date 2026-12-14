import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Form, Button, Alert, Row, Col } from 'react-bootstrap'

export default function ContactPage() {
  const [envoye, setEnvoye] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm()

  const onSubmit = (data) => {
    console.log(data)
    setEnvoye(true)
    reset()
  }

  return (
    <Row className='justify-content-center'>
      <Col md={8} lg={6}>
        <h1 className='mb-4'>Contact</h1>

        {envoye && <Alert variant='success'>Merci, votre message a bien été pris en compte.</Alert>}

        <Form onSubmit={handleSubmit(onSubmit)} className='border p-3'>
          <Form.Group className='mb-3'>
            <Form.Label>Nom et prénom</Form.Label>
            <Form.Control type='text' {...register('name', { required: 'Le nom et prénom sont obligatoires' })} isInvalid={!!errors.name} />
            <Form.Control.Feedback type='invalid'>{errors.name?.message}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group className='mb-3'>
            <Form.Label>Sujet</Form.Label>
            <Form.Control
              type='text'
              {...register('subject', {
                required: 'Le sujet est obligatoire',
                minLength: { value: 5, message: 'Minimum 5 caractères' }
              })}
              isInvalid={!!errors.subject}
            />
            <Form.Control.Feedback type='invalid'>{errors.subject?.message}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group className='mb-3'>
            <Form.Label>Message</Form.Label>
            <Form.Control
              as='textarea'
              rows={5}
              {...register('message', {
                required: 'Le message est obligatoire',
                minLength: { value: 10, message: 'Minimum 10 caractères' }
              })}
              isInvalid={!!errors.message}
            />
            <Form.Control.Feedback type='invalid'>{errors.message?.message}</Form.Control.Feedback>
          </Form.Group>

          <Button type='submit' variant='primary'>Envoyer</Button>
        </Form>
      </Col>
    </Row>
  )
}
