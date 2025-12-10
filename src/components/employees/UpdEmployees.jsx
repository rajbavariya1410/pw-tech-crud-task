import axios from 'axios';
import React, { useRef, useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

export default function UpdEmployees() {
    const [data, setData] = useState("");
    const { id } = useParams();

    const name = useRef("");
    const email = useRef("");
    const department = useRef("");
    const role = useRef("");
    const status = useRef("");
    const joinDate = useRef("");
    const navigate = useNavigate();

    useEffect(() => {
        axios.get(`http://localhost:8000/employees/${id}`).then((response) => {
            setData(response.data);
            name.current.value = response.data.name;
            email.current.value = response.data.email;
            department.current.value = response.data.department;
            role.current.value = response.data.role;
            status.current.value = response.data.status;
            joinDate.current.value = response.data.joinDate;
        });
    }, [id]);

    const UpdEmployees = (e) => {
        e.preventDefault();
        var empData = {
            name: name.current.value,
            email: email.current.value,
            department: department.current.value,
            role: role.current.value,
            status: status.current.value,
            joinDate: joinDate.current.value,
        };

        axios.put(`http://localhost:8000/employees/${id}`, empData).then(() => {
            Swal.fire({
                title: "Great!",
                text: "Your employee successfully Updated!",
                icon: "success"
            })
            navigate('/employees')
        });
    };

    return (
        <>
        <form action="" onSubmit={UpdEmployees} className="max-w-lg mx-auto p-6 bg-white rounded-lg shadow-md space-y-6">
            <div>
                <label className="block text-sm font-medium mb-1">Update Name</label>
                <input
                type="text"
                placeholder="Enter employee name"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                ref={name}
            />
        </div>


        <div>
            <label className="block text-sm font-medium mb-1">Update Email</label>
            <input
                type="email"
                placeholder="Enter email address"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                ref={email}
            />
        </div>


        <div>
            <label className="block text-sm font-medium mb-1">Update Department</label>
            <input
                type="text"
                placeholder="Enter department"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                ref={department}
            />
        </div>


        <div>
            <label className="block text-sm font-medium mb-1">Update Role</label>
            <input
                type="text"
                placeholder="Enter employee role"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                ref={role}
            />
        </div>


        <div>
            <label className="block text-sm font-medium mb-1">Update Status</label>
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
            <label className="block text-sm font-medium mb-1">Update Join Date</label>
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
            Update Employee
        </button>
        </form>
    </>
)
        }
