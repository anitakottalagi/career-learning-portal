import { withRouter,Link } from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const Header=props=>{
    const onLoggingOut=()=>{
       Cookies.remove('jwt_token')
       const {history}=props
       history.replace('/login')
    }

    return(
        <nav className='navbar'> 
            <Link to='/' className='link-style'>
            <div>
                <h1 className='header-logo-heading'>#CAREER</h1>
                <p className="header-logo-paragraph">Learning</p>
            </div>
            </Link>
            <div className='nav-items'>
                <Link to='/' className='link-style'>
                <p className='nav-text'>Home</p>
                </Link>
                <Link to='/courses' className='link-style'>
                <p className='nav-text'>Courses</p>
                </Link>
                <Link to='/recommondation' className='link-style'>
                <p className='nav-text'>Analyze</p>
                </Link>
                <Link to='/about' className='link-style'>
                <p className='nav-text'>About</p>
                </Link>
                <button type='button' onClick={onLoggingOut} className='logout-btn'>Logout</button>
            </div>
        </nav>
    )
}

export default withRouter(Header)