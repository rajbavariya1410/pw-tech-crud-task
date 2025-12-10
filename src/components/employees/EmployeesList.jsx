import React, { useState, useEffect } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

export default function EmployeesList() {
  const [proData, setProData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/employees`);
        setProData(res.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProducts();
  }
    , []);

  //For delete data

  const deletData = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel"
    }).then((result) => {
      if (result.isConfirmed) {
        axios.delete(`http://localhost:8000/employees/${id}`).then(() => {
          Swal.fire("Deleted!", "Your product has been deleted.", "success");
          // refresh list after delete
          axios.get(`http://localhost:8000/employees`).then((res) => setProData(res.data || []));
        }).catch((err) => {
          console.error('Error deleting product', err);
        });
      }
    });
  };

  return (
    <div className="p-6 bg-white rounded-xl border shadow-sm overflow-x-auto">
      <h2 className="text-xl font-semibold mb-4">Employee List</h2>


      <table className="min-w-full text-sm border-collapse">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-3 text-left">Name</th>
            <th className="px-4 py-3 text-left">Email</th>
            <th className="px-4 py-3 text-left">Department</th>
            <th className="px-4 py-3 text-left">Role</th>
            <th className="px-4 py-3 text-left">Status</th>
            <th className="px-4 py-3 text-left">Join Date</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>


        <tbody>
          {proData && proData.map((employee) => (
            <tr key={employee.id} className="border-b hover:bg-gray-50">
              <td className="px-4 py-3">{employee.name}</td>
              <td className="px-4 py-3">{employee.email}</td>
              <td className="px-4 py-3">{employee.department}</td>
              <td className="px-4 py-3">{employee.role}</td>
              <td className="px-4 py-3">{employee.status}</td>
              <td className="px-4 py-3">{employee.joinDate}</td>
              <td className="px-4 py-3 text-right">
                <button
                  className='ml-4 bg-green-600 text-white px-2 py-1 rounded'
                  onClick={() => navigate(`/updemployees/${employee.id}`)}
                >
                  Edit
                </button>
                <button
                  className="ml-4 bg-red-600 text-white px-2 py-1 rounded"
                  key={employee.id}
                  onClick={() => deletData(employee.id)}
                >
                  delete
                </button>
              </td>
            </tr>
          ))}


        </tbody>
      </table>
    </div>
  )
}
