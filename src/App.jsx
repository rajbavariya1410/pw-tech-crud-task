import React from 'react'
import NavbarApp from './components/NavbarApp.jsx'
import Home from './components/Home.jsx'
import EmployeesList from './components/employees/EmployeesList.jsx'
import ClientsList from './components/client/ClientList.jsx'
import FooterApp from './components/FooterApp.jsx'
import EmployeesForm from './components/employees/EmployeesForm.jsx'
import ClientForm from './components/client/ClientForm.jsx'
import UpdClient from './components/client/UpdClient.jsx'
import UpdEmployees from './components/employees/UpdEmployees.jsx'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

export default function App() {
  return (
    <>
      <Router>
        <NavbarApp />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/employees" element={<EmployeesList />} />
          <Route path="/clients" element={<ClientsList />} />
          <Route path="/employeesform" element={<EmployeesForm />} />
          <Route path="/clientsform" element={<ClientForm />} />
          <Route path="/updclient/:id" element={<UpdClient />} />
          <Route path="/updemployees/:id" element={<UpdEmployees />} />
        </Routes>
        <FooterApp />
      </Router>
    </>
  )
}

