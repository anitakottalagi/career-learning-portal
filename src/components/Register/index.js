import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'

import './index.css'

class Register extends Component{
    state={
        name:'',
        email:'',
        password:'',
        errorMsg:''
    }

     onSuccessfulRegistration=()=>{
        const {history}=this.props
        history.replace('/login')
    }

    onSubmitForm=async e=>{
        e.preventDefault()

        const {name,email,password}=this.state
        if(name===''){
            console.log("hi")
            return this.setState({errorMsg:'*Username Required'})
        }else if(email===''){
           return this.setState({errorMsg:'*Email Reqired'})
        }else if(password===''){
           return this.setState({errorMsg:'*Password Required'})
        }

        const userDetails={full_name:name,email,password}
        const url="http://localhost:5000/api/auth/register"
        const options={
            method:'POST',
            headers:{
                'Content-Type':'application/json',
            },
            body:JSON.stringify(userDetails),
        }
        const response=await fetch(url,options)
        console.log(response)
        if(response.ok){
           this.onSuccessfulRegistration()
           this.setState({errorMsg:''})
        }else{
            this.setState({errorMsg:'*Registration failed, Please try again'})
        }
    }

    changeName=e=>{
        this.setState({name:e.target.value})
    }

    changeEmail=e=>{
        this.setState({email:e.target.value})
    }

    changePassword=e=>{
        this.setState({password:e.target.value})
    }

    render(){
        const {name,email,password,errorMsg}=this.state
        const jwtToken=Cookies.get('jwt_token')
         if(jwtToken!==undefined){
            return <Redirect to='/' />
         }
        return(
         <div className="register-background">
            <h1 className="animated-gradient">Create an Account to Begin Learning</h1>
            <form onSubmit={this.onSubmitForm} className="register-form">
                <div>
                <h1 className='form-heading'>#CAREER</h1>
                <p className="form-heading-span">Learning</p>
                </div>
                <label htmlFor='name' className='label'>User Name</label>
                 <input type="text" id='name' value={name} onChange={this.changeName} className="input-field" placeholder='Enter Name' />

                 <label htmlFor='email' className='label'>Email</label>
                 <input type="text" value={email} onChange={this.changeEmail} id='email' className='input-field' placeholder='Enter Email' />

                 <label htmlFor='password' className='label'>Password</label>
                 <input type="password" value={password} onChange={this.changePassword} id='password' className='input-field' placeholder='Enter Password'/>

                 <button type="submit" className='register-btn'>Register</button>
                  <p className="error-message">{errorMsg}</p>
            </form>
         </div>
        )
    }
}

export default Register