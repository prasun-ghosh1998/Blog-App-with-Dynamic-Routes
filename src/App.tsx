import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Home from './pages/Home'
import BlogDetails from './pages/BlogDetails'
import Author from './pages/Author'
import NotFound from './pages/NotFound'
function App() {

  return (
<>
<BrowserRouter>
<Routes>
<Route path='/' element={<Home/>}/>
<Route path="/blog/:id" element={<BlogDetails />} />
<Route path="/author/:authorId" element={<Author/>} />
<Route path="*" element={<NotFound/>} />
</Routes>
</BrowserRouter>
</>
  )
}

export default App
