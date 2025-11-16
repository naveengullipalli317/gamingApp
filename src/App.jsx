import React from 'react'
import { Route, Routes, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import AdminLayout from './layout/AdminLayout';

function App() {
  return (
    <Routes>
      {/* Redirect from root "/" to "/en" */}
      <Route path="/" element={<Navigate to="/en" replace />} />

      {/* AdminLayout with language prefix */}
      <Route path=":lang" element={<AdminLayout />}>
        <Route index element={<Home />} />
        {/* Add more routes here under AdminLayout */}
      </Route>

      {/* Optional: catch all unknown routes */}
      <Route path="*" element={<Navigate to="/en" replace />} />
    </Routes>
  );
}

export default App;
