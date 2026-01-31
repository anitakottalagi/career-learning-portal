import {Component} from 'react'
import Header from '../Header'
import {Oval} from 'react-loader-spinner'

import './index.css'

const skillsList=[
  "Business Analysis", "Requirement Gathering", "Excel", "SQL", "Documenting",
  "Power BI", "DAX", "Data Modeling", "Data Visualization", "Tableau", "Dashboards",
  "Calculated Fields", "Pivot Tables", "VLOOKUP", "Data Cleaning", "Charts",
  "PostgreSQL", "Joins", "Indexes", "Stored Procedures", "Python", "OOP",
  "Data Structures", "APIs", "Flask", "Java", "Spring", "Hibernate", "JavaScript",
  "ES6", "DOM", "Async Programming", "React", "Hooks", "Redux", "HTML", "CSS",
  "Node.js", "Express", "REST APIs", "JWT", "MongoDB", "Responsive Design",
  "Bootstrap", "User Research", "Wireframing", "Prototyping", "Figma",
  "Usability Testing", "UI Design", "Linux", "Docker", "Kubernetes", "CI/CD",
  "AWS", "EC2", "S3", "IAM", "Cloud Basics", "Azure", "Virtual Machines",
  "Networking", "Security", "Azure DevOps", "Manual Testing", "Test Cases",
  "SDLC", "Bug Tracking", "JIRA", "Selenium", "TestNG", "Automation Framework",
  "API Testing", "Cyber Security", "SIEM", "Threat Analysis", "Network Security",
  "Ethical Hacking", "Penetration Testing", "Kali Linux", "OWASP", "TCP/IP",
  "Routing", "Switching", "Firewall", "Android", "Kotlin", "Firebase", "XML",
  "Swift", "iOS", "Xcode", "UIKit", "Core Data", "Flutter", "Dart",
  "Cross Platform", "Artificial Intelligence", "Deep Learning",
  "Neural Networks", "Machine Learning", "TensorFlow", "Scikit-learn",
  "Statistics", "Blockchain", "Solidity", "Smart Contracts", "Ethereum",
  "Web3", "Unity", "C#", "Game Physics", "3D Modeling", "Game Design",
  "ETL", "Apache Spark", "Data Warehousing", "Big Data", "Hadoop", "Kafka",
  "Scala", "Cloud Architecture", "Monitoring", "Automation", "SRE", "DevOps",
  "Databases", "OAuth", "Postman", "Testing Basics", "JMeter", "Load Testing",
  "Performance Metrics", "MySQL", "Backup", "Indexing", "Database Security",
  "OLAP", "Reporting", "Product Management", "Agile", "Scrum",
  "Roadmapping", "Analytics", "Sprint Planning", "Team Facilitation",
  "Troubleshooting", "Networking Basics", "OS", "Customer Support",
  "Windows Server", "Shell Scripting", "Embedded C", "Microcontrollers",
  "RTOS", "IoT", "Sensors", "Embedded Systems", "MQTT", "AR", "VR",
  "Robotics", "ROS", "Control Systems", "AI"
]

class CareerAnalyze extends Component{
    state={
        recommondationList:[],
        selectedSkills:[],
        showAnalyzer:false,
        isLoading:false
    }

    getCareerRecomondation=async()=>{
        this.setState({showAnalyzer:true,isLoading:true})
        const {selectedSkills}=this.state
        const url='http://localhost:5000/api/courses/recommend'
        const options={
            method:'POST',
            headers:{
                'Content-Type':'application/json',
            },
            body:JSON.stringify({skills:selectedSkills})
        }
        const res=await fetch(url,options)
        if(res.ok){
            this.setState({isLoading:false})
            const data=await res.json()
        this.setState({recommondationList:data})
        }
        
    }
    
    triggerSkill=(skill)=>{
       this.setState((prev)=>({
        selectedSkills:prev.selectedSkills.includes(skill)
        ?prev.selectedSkills.filter(s=>s!==skill)
        :[...prev.selectedSkills,skill]
       }))
    }

    onBackAnalyzer=()=>{
        this.setState({showAnalyzer:false})
    }


    render(){
        const {selectedSkills,showAnalyzer,recommondationList,isLoading}=this.state
        const filteredrecommondationList=recommondationList.filter(each=>Number(each.match)>0)
    
        return(
            <>
            <Header />
            {showAnalyzer?
            <div className='analyze-container'>
                <h1 className='analyze-heading'>Career fit results</h1>
                {isLoading &&
                <div className="container">
                    <Oval height={60} width={60} color="#2563eb" secondaryColor="#93c5fd" strokeWidth={4} visible={true} ariaLabel='Loading' />
                </div>
               }
               {filteredrecommondationList.map(each=>
                <div className='result-card'>
                    <h1>Recommended Career: {each.name}</h1>
                    <p>Career Match: {each.match}%</p>
                    <p>Missing Skills:</p>
                    <ul className='missing-card'>
                    {each.missing.map(e=>
                        <p className='missing-item'>{e}</p>
                    )}
                    </ul>
                </div>
               )}
               <button onClick={this.onBackAnalyzer} className='back-btn'>Back</button>
            </div>
            :
            <div className="skills-container">
                <div className='analyze-card'>
                <h1 className='skill-heading'>Select Your Skills here... </h1>
                <button type="button" onClick={this.getCareerRecomondation} className='analyze-btn'>Analyze Course</button>
                </div>
                {skillsList.map(skill=>{
                    const isSelected=selectedSkills.includes(skill);
                    return(
                        <button type="button" key={skill}
                         onClick={()=>this.triggerSkill(skill)}
                         className={isSelected?"active-skill-btn":"skill-btn"}
                         >{skill}</button>
                    )
                }
                )}
            </div>
            }
            </>
        )
    }
}

export default CareerAnalyze