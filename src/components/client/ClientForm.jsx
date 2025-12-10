import axios from 'axios';
import React,{useRef} from 'react'
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

export default function ClientForm() {
  const name = useRef("");
  const contactPerson = useRef("");
  const email = useRef("");
  const phone = useRef("");
  const address = useRef("");
  const status = useRef("");
  const joinDate = useRef("");
  const navigate = useNavigate();

  const addClient =async (e) => {
    e.preventDefault();
    var clientData = {
      name: name.current.value,
      contactPerson: contactPerson.current.value,
      email: email.current.value,
      phone: phone.current.value,
      address: address.current.value,
      status: status.current.value,
      joinDate: joinDate.current.value,
    }
    try {
      axios.post(`http://localhost:8000/clients`, clientData).then(() => {
        Sawl.fire({
          title: "Success!",
          text: "New client has been added!",
          icon: "success"
        });
        navigate('/clients');
        e.target.reset();
      })
    } catch (error) {
      console.log('error generating', error);
    }
  }

  return (
    <div className="max-w-xl p-6 bg-white rounded-xl shadow-md border m-auto mt-10">
      <h2 className="text-xl font-semibold mb-6">Add New Client</h2>


      <form className="space-y-4" onSubmit={addClient}>
        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input
            type="text"
            placeholder="Enter employee name"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            ref={name}
          />
        </div>


        <div>
          <label className="block text-sm font-medium mb-1">ContactPerson</label>
          <input
            type="text"
            placeholder="Enter email address"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            ref={contactPerson}
          />
        </div>


        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            placeholder="Enter department"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            ref={email}
          />
        </div>


        <div>
          <label className="block text-sm font-medium mb-1">Phone</label>
          <input
            type="tel"
            placeholder="Enter employee role"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            ref={phone}
          />
        </div>


        <div>
          <label className="block text-sm font-medium mb-1">address</label>
          <input
            type="text"
            placeholder="Enter employee role"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            ref={address}
          />
        </div>


        <div>
          <label className="block text-sm font-medium mb-1">Status</label>
          <select
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" ref={status}
          >
            <option value="">Select status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>


        <div>
          <label className="block text-sm font-medium mb-1">Join Date</label>
          <input
            type="date"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            ref={joinDate}
          />
        </div>


        <button
          type="submit"
          className="w-full py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
        >
          Add Client
        </button>
      </form>
    </div>
  )
}
