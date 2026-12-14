import { Card, Col, Badge } from 'react-bootstrap'

export default function SkillCard({ skill }) {
  return (
    <Col md={6} lg={4} className='mb-4'>
      <Card className='h-100 shadow-sm'>
        <Card.Body>
          <Card.Title>{skill.title}</Card.Title>
          <Card.Text>{skill.description}</Card.Text>
        </Card.Body>
        <Card.Footer className='d-flex justify-content-between align-items-center'>
          <Badge bg='success'>{skill.daily_price} € / jour</Badge>
          {skill.pseudo && <small className='text-muted'>par {skill.pseudo}</small>}
        </Card.Footer>
      </Card>
    </Col>
  )
}
