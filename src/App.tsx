import './App.css'
import { BrowserRouter } from 'react-router-dom'
import SignUpPage from './components/signup/signup'

function App() {

  return (
    <div>
      <BrowserRouter>
        <SignUpPage />
      </BrowserRouter>
    </div>
  )
}

export default App
