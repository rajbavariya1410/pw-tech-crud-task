import axios from 'axios';
import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

export default function ClientList() {
  const [proData, setProData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/clients`);
        setProData(res.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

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
        axios.delete(`http://localhost:8000/clients/${id}`).then(() => {
          Swal.fire("Deleted!", "Your product has been deleted.", "success");
          // refresh list after delete
          axios.get(`http://localhost:8000/clients`).then((res) => setProData(res.data || []));
        }).catch((err) => {
          console.error('Error deleting product', err);
        });
      }
    });
  };

  return (
    <div className="p-6 bg-white rounded-xl border shadow-sm overflow-x-auto">
      <h2 className="text-xl font-semibold mb-4">Client List</h2>


      <table className="min-w-full text-sm border-collapse">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-3 text-left">Name</th>
            <th className="px-4 py-3 text-left">contactPerson</th>
            <th className="px-4 py-3 text-left">Email</th>
            <th className="px-4 py-3 text-left">phone</th>
            <th className="px-4 py-3 text-left">address</th>
            <th className="px-4 py-3 text-left">status</th>
            <th className="px-4 py-3 text-left">joinDate</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>


        <tbody>
          {proData && proData.map((client) => (
            <tr key={client.id} className="border-b hover:bg-gray-50">
              <td className="px-4 py-3">{client.name}</td>
              <td className="px-4 py-3">{client.contactPerson}</td>
              <td className="px-4 py-3">{client.email}</td>
              <td className="px-4 py-3">{client.phone}</td>
              <td className="px-4 py-3">{client.address}</td>
              <td className="px-4 py-3">{client.status}</td>
              <td className="px-4 py-3">{client.joinDate}</td>

              <td className="px-4 py-3 text-right">
                <button
                  className='ml-4 bg-green-600 text-white px-2 py-1 rounded'
                  onClick={() => navigate(`/updclient/${client.id}`)}
                >
                  Edit
                </button>
                <button
                  className="ml-4 bg-red-600 text-white px-2 py-1 rounded"
                  key={client.id}
                  onClick={() => deletData(client.id)}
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
