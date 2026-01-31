import {Component} from 'react'
import { FaSearch } from "react-icons/fa";
import CourseItem from '../CourseItem'
import {Oval} from 'react-loader-spinner'

import './index.css'
import Header from '../Header';

class Courses extends Component{
    state={
        coursesList:[],
        searchInput:'',
        isLoading:false
    }

    componentDidMount(){
        this.getCourses()
    }

    getCourses=async ()=>{
        this.setState({isLoading:true})
        const url='http://localhost:5000/api/courses'
        const response=await fetch(url)
        if(response.ok){
            const data=await response.json()
        console.log(data)
        const updatedData=data.map(each=>({
            courseId:each.course_id,
            courseName:each.course_name,
            description:each.description,
            imageUrl:each.image_url,
            level:each.level
        }))
        this.setState({coursesList:updatedData,isLoading:false})
        }
        
    }

    onChangeSearchInput=e=>{
        this.setState({searchInput:e.target.value})
    }

    renderLoader = () => (
    <div className="container">
      <Oval height={60} width={60} color="#2563eb" secondaryColor="#93c5fd" strokeWidth={4} visible={true} ariaLabel='Loading' />
    </div>
  )

  renderCourseContainer=()=>{
    const {searchInput,coursesList}=this.state
        const filteredCourseList=coursesList.filter(each=>each.courseName.toLowerCase().includes(searchInput.toLowerCase()))
        return(
            <>
            <div className='course-container'>
                <h1 className='home-heading'>Courses</h1>
                <div className='search-card'>
                <input type='search' className='search-field' value={searchInput} onChange={this.onChangeSearchInput} placeholder='Search' />
                <FaSearch />
                </div>
                {filteredCourseList.length===0?
            <div className='container'>
                <img
                src="https://assets.ccbp.in/frontend/react-js/not-found-blog-img.png"
                alt="not-found"
                className="not-found-img"
                />
                <h1>Not Found</h1>
            </div>:
                <ul className='course-list'>
                    {filteredCourseList.map(each=>
                        <CourseItem details={each} key={each.courseId} />
                    )}
                </ul>
  }
            </div>

            </>
        )
  }

    render(){
        const {isLoading}=this.state
        return(
            <>
            <Header />
            {isLoading?this.renderLoader():this.renderCourseContainer()}
            </>
        )
    }
}

export default Courses