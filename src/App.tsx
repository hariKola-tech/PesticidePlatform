import HomePage from "./Pages/HomePage"
import SearchForm from "./Pages/SearchForm"
import { BrowserRouter, Link, Routes, Route } from "react-router-dom"
import { Button } from "@mui/material"
import ProductCanvas from "./Pages/productCanvas"

const App = () =>{
  return(
    <>
      <BrowserRouter>
        <nav style={{display:"flex", gap:10, justifyContent:"center", marginTop:50}}>
          <Button variant="contained"><Link to='/'>Home</Link></Button>
          <Button variant="contained"><Link to='/Search'>Search Products</Link></Button>
          <Button variant="contained"><Link to='/ProductCanvas'>All Products</Link></Button>
        </nav>
        <Routes>
          <Route path="/" element={<HomePage/>}/>
          <Route path='/Search' element={<SearchForm/>}/>
          <Route path="/ProductCanvas" element={<ProductCanvas/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}
export default App