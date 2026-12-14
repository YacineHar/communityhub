import { useEffect } from 'react'
import { Row, Alert } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { fetchSkills } from '../features/skills/skillsSlice'
import SkillCard from '../components/skills/SkillCard'

export default function SkillsPage() {
  const dispatch = useDispatch()
  const { list, loading, error } = useSelector((state) => state.skills)

  useEffect(() => {
    dispatch(fetchSkills())
  }, [dispatch])

  return (
    <>
      <h1 className='mb-4'>Compétences proposées</h1>
      {loading && <p>Chargement...</p>}
      {error && <Alert variant='danger'>{error}</Alert>}
      {!loading && list.length === 0 && <p>Aucune compétence pour le moment.</p>}
      <Row>
        {list.map((skill) => (
          <SkillCard key={skill.id} skill={skill} />
        ))}
      </Row>
    </>
  )
}
