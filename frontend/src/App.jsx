import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Library from './pages/Library';
import Viewer from './pages/Viewer';


export default function App(){
return (
<div className="p-4">
<nav style={{ marginBottom: 20 }}>
<Link to="/">Library</Link> | <Link to="/login">Login</Link> | <Link to="/signup">Signup</Link>
</nav>
<Routes>
<Route path="/" element={<Library/>} />
<Route path="/login" element={<Login/>} />
<Route path="/signup" element={<Signup/>} />
<Route path="/viewer/:uuid" element={<Viewer/>} />
</Routes>
</div>
)
}