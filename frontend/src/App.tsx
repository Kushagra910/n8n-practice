
import {BrowserRouter , Routes ,Route} from 'react-router-dom'
import CreateWorkflow from './components/CreateWorkflow'
import './App.css'

function App() {
 

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/dashboard' element={<CreateWorkflow/>}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
