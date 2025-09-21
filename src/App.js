import './App.css';
import Navbar from './component/Navbar';
import TextForm from './component/TextForm';
import About from './component/About';
import React, { useState } from 'react';
import Alert from './component/alert';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  const [mode, setMode] = useState('light');
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    })
    setTimeout(() => {
      setAlert(null);
    }, 1500);
  }
const removeBodyClasses=()=>{
   document.body.classList.remove('bg-dark')
   document.body.classList.remove('bg-info')
   document.body.classList.remove('bg-warning')
   document.body.classList.remove('bg-danger')
   document.body.classList.remove('bg-success')
}
  const toogleMode = (cls) => {
    removeBodyClasses();
    document.body.classList.add('bg-'+cls)
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#042743';
      showAlert("Dark mode has been enabled", "success");
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("Light mode has been enabled", "success");
    }
  }

  return (
    <Router>
      {/* Navbar har page pe show hoga */}
      <Navbar title="Textutils" mode={mode} toogleMode={toogleMode} />
      <Alert alert={alert} />

      <div className="container my-3">
        <Routes>
          <Route path="/" element={
            <TextForm
              showAlert={showAlert}
              heading="Try Textutils - word counter, character counter, Remove extra spaces"
              mode={mode}
            />
          } />

          <Route path="/about" element={<About mode={mode} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
