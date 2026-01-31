import {Link} from 'react-router-dom'
import './index.css'
import Header from '../Header'

const Home =()=>(
  <>
  <Header />
  <div className='home-container'>
    <h1 className='banner-text'>Your Roadmap to a successful Tech Career</h1>
    <p className='banner-text'>"Structured learning paths with curated courses,roadmaps and resourses."</p>
    <div className='button-card'>
    <Link to='/courses' className='home-link-style'>
      <button type="button" className='pro-btn'>Courses</button>
    </Link>
    <Link to='/recommondation' className='home-link-style'>
      <button type="button" className='pro-btn'>Career Analyze</button>
    </Link>
    </div>
  </div>
  </>
)

export default Home