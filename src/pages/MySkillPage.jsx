import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Form, Button, Alert, Row, Col } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { addSkill, fetchMySkills, resetSkillMessage } from '../features/skills/skillsSlice'
import SkillCard from '../components/skills/SkillCard'

export default function MySkillPage() {
  const dispatch = useDispatch()
  const user = useSelector((state) => state.auth.user)
  const { mine, error, added } = useSelector((state) => state.skills)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm()

  useEffect(() => {
    dispatch(resetSkillMessage())
    dispatch(fetchMySkills(user.id))
  }, [dispatch, user.id])

  useEffect(() => {
    if (added) {
      reset()
    }
  }, [added, reset])

  const onSubmit = (data) => {
    dispatch(addSkill({
      title: data.title,
      description: data.description,
      daily_price: Number(data.daily_price)
    }))
  }

  return (
    <>
      <h1 className='mb-4'>Mes compétences</h1>
      <Row>
        <Col lg={4} className='mb-4'>
          <Form onSubmit={handleSubmit(onSubmit)} className='border p-3'>
            <h2 className='fs-5 mb-3'>Ajouter une compétence</h2>
            {added && <Alert variant='success'>La compétence a bien été ajoutée.</Alert>}
            {error && <Alert variant='danger'>{error}</Alert>}

            <Form.Group className='mb-3'>
              <Form.Label>Titre</Form.Label>
              <Form.Control type='text' {...register('title', { required: 'Le titre est obligatoire' })} isInvalid={!!errors.title} />
              <Form.Control.Feedback type='invalid'>{errors.title?.message}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className='mb-3'>
              <Form.Label>Description</Form.Label>
              <Form.Control as='textarea' rows={4} {...register('description', { required: 'La description est obligatoire' })} isInvalid={!!errors.description} />
              <Form.Control.Feedback type='invalid'>{errors.description?.message}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className='mb-3'>
              <Form.Label>Prix journalier (€)</Form.Label>
              <Form.Control
                type='number'
                {...register('daily_price', {
                  required: 'Le prix est obligatoire',
                  min: { value: 1, message: 'Le prix doit être positif' }
                })}
                isInvalid={!!errors.daily_price}
              />
              <Form.Control.Feedback type='invalid'>{errors.daily_price?.message}</Form.Control.Feedback>
            </Form.Group>

            <Button type='submit' variant='primary'>Ajouter</Button>
          </Form>
        </Col>

        <Col lg={8}>
          {mine.length === 0 && <p>Vous n'avez pas encore de compétence.</p>}
          <Row>
            {mine.map((skill) => (
              <SkillCard key={skill.id} skill={skill} />
            ))}
          </Row>
        </Col>
      </Row>
    </>
  )
}
