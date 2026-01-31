import {Component} from 'react'
import {Link} from 'react-router-dom'
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import Cookies from 'js-cookie'
import './index.css'
import { Redirect } from 'react-router-dom/cjs/react-router-dom.min'

class Login extends Component{
    state={
        email:'',
        password:'',
        errorMsg:''
    }

    onSubmitSuccess = jwtToken => {
    const {history} = this.props

    Cookies.set('jwt_token', jwtToken, {
      expires: 30,
      path: '/',
    })
    history.replace('/')
  }

  submitLoginForm = async event => {
    event.preventDefault()
    const {email, password} = this.state
    const userDetails = {email, password}
    const url = 'http://localhost:5000/api/auth/login'
    const options = {
      method: 'POST',
      headers:{
                'Content-Type':'application/json',
            },
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    console.log(response)
    const data = await response.json()
    if (response.ok === true) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.setState({errorMsg:'*Invalid Email or Password'})
    }
  }

  changeEmail=e=>{
    this.setState({email:e.target.value})
  }

  changePassword=e=>{
    this.setState({password:e.target.value})
  }

    render(){
        const {email,password,errorMsg}=this.state
        console.log(email,password)
        const jwtToken=Cookies.get('jwt_token')
        if(jwtToken!==undefined){
            return <Redirect to='/' />
        }
        return(
            <div className="login-background">
                <h1 className="animated-gradient">Welcome Back, Learner</h1>
                <form className="register-form" onSubmit={this.submitLoginForm} >
                <div>
                <h1 className='form-heading'>#CAREER</h1>
                <p className="form-heading-span">Learning</p>
                </div>
                <div className="login-card">
                  <MdEmail />
                  <input type="text" id='email' className='login-input' value={email} onChange={this.changeEmail} placeholder='Enter Email' />
                </div>
                <div className="login-card">
                  <RiLockPasswordFill />
                   <input type="password" id='password' className='login-input' value={password} onChange={this.changePassword} placeholder='Enter Password'/>
                </div>
                 <button type="submit" className='register-btn'>Login</button>
                 <p className="error-message">{errorMsg}</p>
            </form>
            <p className="login-text">Don't have an account?</p> 
            <Link to="/register">
            <button type="button" className="primary-register-btn">Register</button>
            </Link>
            </div>
        )
    }
}

export default Login