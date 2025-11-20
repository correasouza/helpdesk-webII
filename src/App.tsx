import { Route, Routes } from 'react-router'
import Login from './pages/login/login.tsx'
import Register from './pages/register/register.tsx'

function App() {
  return (
    <div>
      <Routes>
        <Route path="/helpdesk-webII" element={<Login />} />
        <Route path="/helpdesk-webII/register" element={<Register />} />
      </Routes>
    </div>
  )
}

export default App
