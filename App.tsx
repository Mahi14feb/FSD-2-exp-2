import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { AppBar, Toolbar, Button, Container, Box } from '@mui/material'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import AdminPanel from './pages/AdminPanel'

const App: React.FC = () => {
  return (
    <Router>
      <AppBar position="sticky" sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <Toolbar>
          <Box sx={{ flexGrow: 1 }}>
            <Link to="/" style={{ textDecoration: 'none' }}>
              <Button color="inherit" sx={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
                Responsive UI Experiment
              </Button>
            </Link>
          </Box>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <Button color="inherit">Landing</Button>
          </Link>
          <Link to="/dashboard" style={{ textDecoration: 'none' }}>
            <Button color="inherit">Dashboard</Button>
          </Link>
          <Link to="/admin" style={{ textDecoration: 'none' }}>
            <Button color="inherit">Admin Panel</Button>
          </Link>
        </Toolbar>
      </AppBar>

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>
    </Router>
  )
}

export default App
