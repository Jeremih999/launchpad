import './App.css'
import Create from './components/Create'
import Header from './components/Header'

function App() {

  return (
    <div className="App">
      <Header /> 
      <div className='main'>
        <Create />
      </div>
    </div>
  )
}

export default App
