import React from 'react'
import { Link } from 'react-router-dom'

export default function NavbarApp() {
  return (
    <>
        <nav className="bg-blue-600 p-4 text-white flex justify-between items-center">
            <h1 className="text-2xl font-bold">My CRUD App</h1>
            <ul className="mt-2 flex">
                <li className="mr-6">
                    <Link to="/" className="hover:underline">Home</Link>
                </li>
                <li className="mr-6">
                    <Link to="/employees" className="hover:underline">Employees</Link>
                </li>
                <li>
                    <Link to="/clients" className="hover:underline">Clients</Link>
                </li>
            </ul>
        </nav>
    </>
  )
}
