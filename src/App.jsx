
import './index.css'
import './App.css'
import Navbar from './components/Navbar'
import Product from './pages/Product'
import Home from './pages/Home'
import About from './pages/About'
import { Route, RouterProvider, Routes } from 'react-router-dom'

import { createBrowserRouter, createRoutesFromElements } from 'react-router-dom'
import RootLayout from './layout/RootLayout'
import ContactLayout from './layout/ContactLayout'
import ContactInfo from './components/ContactInfo'
import ContactForm from './components/ContactForm'
import NotFound from './components/NotFound'
import Jobs, { jobsLoader } from './pages/Jobs'
import JobLayout from './layout/JobLayout'


function App() {
 
const router = createBrowserRouter(
        createRoutesFromElements(
            <Route path='/' element={<RootLayout/>}>
              <Route index element={<Home/>}/>
              <Route path='products' element={<Product/>} />
              <Route path='about' element={<About/>} />
              <Route path='contact' element={<ContactLayout/>}>
                <Route path='info' element={<ContactInfo/>}/>
                <Route path='form' element={<ContactForm/>}/>
              </Route>
              <Route path='jobs' element={<JobLayout/>}>
                  <Route index element={<Jobs/>} loader={jobsLoader}/>
              </Route>
              <Route path='*' element={<NotFound/>}/>
            </Route>
        )
    )
  return (
    <>
     <RouterProvider router={router}/>
    </>
  )
}

export default App
