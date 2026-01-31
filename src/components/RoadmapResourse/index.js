import ReactPlayer from 'react-player'
import {Component} from 'react'
import Header from '../Header'
import './index.css'

class RoadmapResourse extends Component{
    state={
        roadmap:[],
        resourse:[]
    }

    componentDidMount(){
        this.onGetRoadmap()
        this.onGetResourses()
    }

    onGetRoadmap=async()=>{
        const {match}=this.props
        const {params}=match
        const {id}=params
        console.log(id)

        const url=`http://localhost:5000/api/courses/${id}/roadmap`
        const response=await fetch(url)
        const data=await response.json()
        const updatedData=data.map(each=>({
            stepNumber:each.step_number,
            details:each.details,
            title:each.title
        }))
        console.log(data)
        this.setState({roadmap:updatedData})
    }

    onGetResourses=async()=>{
        const {match}=this.props
        const {params}=match
        const {id}=params
        console.log(id)

        const url=`http://localhost:5000/api/courses/${id}/resources`
        const response=await fetch(url)
        const data=await response.json()
        console.log(data)
        const updatedData=data.map(each=>({
            link:each.link,
            title:each.title
        }))
        console.log(updatedData)
        this.setState({resourse:updatedData})
    }

    render(){
        const {roadmap,resourse}=this.state
        return(
         <>
           <Header />
           <div className='roadmap-resourse'>
           <div class="roadmap">
                <h1 className='roadmap-heading'>Learning Roadmap</h1>
                 {roadmap.map(each=>
                    <div className='step'>
                        <h2 className='step-title'>{each.stepNumber}. {each.title}</h2>
                        <p className='step-details'>{each.details}</p>
                    </div>
                )}
            </div>
            <div className="resourse-conatiner">
                <h1 className='resourse-heading'>Resourses</h1>
                 {resourse.map(each=>
                    <div className='resourse-item'>
                        <ReactPlayer src={each.link} width='500px' height='300px' />
                        <h3 className='link-title'>{each.title}</h3>
                    </div>
                 )}
            </div>
            </div>
         </>
        )
    }
}

export default RoadmapResourse
