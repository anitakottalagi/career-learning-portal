import {BrowserRouter,Route,Switch} from 'react-router-dom'
import Register from './components/Register'
import Home from './components/Home'
import Login from './components/Login'
import ProtectedRoute from './components/ProtectedRoute'
import RoadmapResourse from './components/RoadmapResourse'
import Courses from './components/Courses'
import CareerAnalyze from './components/CareerAnalyze'
import './App.css';

function App() {
  return (
    <BrowserRouter>
    <Switch>
      <Route exact path='/register' component={Register} />
      <Route exact path='/login' component={Login} />
      <ProtectedRoute exact path='/' component={Home} />
      <ProtectedRoute eaxct path='/courses' component={Courses} />
      <ProtectedRoute exact path='/:id/roadmap' component={RoadmapResourse} />
      <ProtectedRoute eaxct path='/recommondation' component={CareerAnalyze} />
    </Switch>
    </BrowserRouter>
  )
}

export default App;
