import { Route,Routes} from 'react-router-dom'
import Home from './home'
import "./style.css"
import "react-router-dom"
import House from "./pages/House"
import Community from './pages/community'
import Classified from './pages/classified'
import Furniture from "./pages/furniture"
import Job from "./pages/job"
import Moters from './pages/moters'

import Motercard from "./cards/motercard"
import Communitycard from './cards/communitycard'
import Classifiedcard from './cards/classifiedcard'
import Furniturecard from './cards/furniturecard'
import Housecard from "./cards/housecard"
import Jobcard from './cards/jobcard'
function App() 
{

  return (
    <>
     <Routes>
      <Route path='/'element={<Home/>}/>
      <Route path='/moters'element={<Moters/>}/>
      <Route path='/house'element={<House/>}/>
      <Route path='/community'element={<Community/>}/>
      <Route path='/classified'element={<Classified/>}/>
      <Route path='/furniture'element={<Furniture/>}/>
      <Route path='/job'element={<Job/>}/>
       
      <Route path='/motercard'element={<Motercard/>}/>
      <Route path='/housecard'element={<Housecard/>}/>
      <Route path='/communitycard'element={<Communitycard/>}/>
      <Route path='/classifiedcard'element={<Classifiedcard/>}/>
      <Route path='/furniturecard'element={<Furniturecard/>}/>
      <Route path='/jobcard'element={<Jobcard/>}/>
      
     </Routes>
    </>
  )
}

export default App
