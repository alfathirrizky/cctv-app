import React from 'react';
import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Layout from './layouts/layout';


function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}

export default App;
