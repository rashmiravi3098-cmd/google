
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
{/*import Task from './components/Task'
import Task1 from'./components/Task1'
import Localstorage from './components/Localstorage'
import Preference from './components/Preference'
import Counter from './components/Counter'
import LightDark from './components/LightDark'
import Remember from './components/Remember'
import Students from './components/Students'
import Stopwatch from './components/Stopwatch'*/}
import API from './components/API'
import API2 from './components/API2'
import API3 from './components/API3'
function App() {

  return (
    <BrowserRouter>
    <Routes>
    {/*<Task/>
    <Task1/>
    <Localstorage/>
    <Preference/>
    <Counter/>
    <LightDark/>
    <Remember/>
    <Students/>
    <Stopwatch/>*/}
    <Route path='/api' element={<API/>}></Route>
    <Route path='/api2' element={<API2/>}></Route>
    <Route path='/api3' element={<API3/>}></Route>
    </Routes>
    </BrowserRouter>
  )
}

export default App
