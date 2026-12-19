import './App.css'
import { BrowserRouter } from 'react-router-dom'
import Navbar from './components/navbar/navbar'

function App() {

  return (
    <div>
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    </div>
  )
}

export default App
