
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Form from "./Component/form";
import Formdata from "./Component/Formdata";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function App(){
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Form />} />
      <Route path="formdata" element={<Formdata />} />
    
    </Routes>
    </BrowserRouter>
  )

}
export default App;