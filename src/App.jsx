
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Home from './pages/Home'
import Medicines from './pages/Medicines'
import AddMedicine from './pages/AddMedicine'
import EditMedicine from './pages/EditMedicine'
import PageNotFound from './pages/PageNotFound'
import History from "./pages/History";




function App() {
  
  return (
    <>
      <Header/>

       <div style={{ minHeight: "80vh" }}>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/medicines' element={<Medicines/>}/>
          <Route path='/add' element={<AddMedicine/>}/>
          <Route path='/edit/:id' element={<EditMedicine/>}/>
          <Route path="/history" element={<History />} />
          <Route path='/*' element={<PageNotFound/>}/>
        </Routes>
      </div>
      
      <Footer/>
    </>
  )
}

export default App
