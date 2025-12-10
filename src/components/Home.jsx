import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate();
  return (
    <div className="h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center space-y-6">
        <h1 className="text-4xl font-bold">HRM / CRM Dashboard</h1>

        <p className="text-gray-600">
          Manage your Employees & Clients easily
        </p>

        <div className="flex gap-4 justify-center">
          <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg"
          onClick={() => navigate('/employeesform')}
          >
            Add Employee
          </button>

          <button className="px-6 py-3 bg-green-600 text-white rounded-lg"
          onClick={() => navigate('/clientsform')}
          >
            Add Client
          </button>
        </div>
      </div>
    </div>
  )
}
