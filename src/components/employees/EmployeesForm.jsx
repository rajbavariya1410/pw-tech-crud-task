import React,{useRef} from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
export default function EmployeesForm() {
  const name = useRef("");
  const email = useRef("");
  const department = useRef("");
  const role = useRef("");
  const status = useRef("");
  const joinDate = useRef("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    var empData = {
      name: empname.current.value,
      email: empemail.current.value,
      department: empdepartment.current.value,
      role: emprole.current.value,
      status: empstatus.current.value,
      joinDate: empjoindate.current.value,
    }
    try {
      axios.post(`http://localhost:8000/employees`, empData).then(() => {
        Swal.fire({
          title: "Success!",
          text: "New employee has been added!",
          icon: "success"
        });
        navigate('/employees');
        e.target.reset();
      })
    }
    catch (error) {
      console.log('error generating', error);
    }
  }


  return (
    <div className="max-w-xl p-6 bg-white rounded-xl shadow-md border m-auto mt-10">
      <h2 className="text-xl font-semibold mb-6">Add New Employee</h2>


      <form className="space-y-4" onSubmit={handleSubmit}>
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
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            placeholder="Enter email address"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            ref={email}
          />
        </div>


        <div>
          <label className="block text-sm font-medium mb-1">Department</label>
          <input
            type="text"
            placeholder="Enter department"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            ref={department}
          />
        </div>


        <div>
          <label className="block text-sm font-medium mb-1">Role</label>
          <input
            type="text"
            placeholder="Enter employee role"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            ref={role}
          />
        </div>


        <div>
          <label className="block text-sm font-medium mb-1">Status</label>
          <select
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            ref={status}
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
          Add Employee
        </button>
      </form>
    </div>
  )
}
