import {Link} from 'react-router-dom'
import './index.css'

const CourseItem=props=>{
    const {details}=props
    const {courseId,courseName,imageUrl,level,description}=details

    return(
        <Link to={`/${courseId}/roadmap`} className='link-style'>
        <li className='course-item'>
            <img src={imageUrl} alt='course' className='course-img' />
            <p className='description'>{level}</p>
            <h1 className='course-name'>{courseName}</h1>
            <p className='description'>{description}</p>
        </li>
        </Link>
    )
}

export default CourseItem