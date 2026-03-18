import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Homepage from './Homepage.jsx';
import BlogUpload from './BlogUpload.jsx';

const App = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Homepage />} />
                <Route path="/upload" element={<BlogUpload />} />
            </Routes>
        </Router>
    );
};

export default App;