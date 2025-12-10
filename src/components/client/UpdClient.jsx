import axios from 'axios';
import React, { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import Swal from 'sweetalert2';

export default function ClientForm() {
    const { id } = useParams();
    const [data, setData] = useState("");

    const name = useRef("");
    const contactPerson = useRef("");
    const email = useRef("");
    const phone = useRef("");
    const address = useRef("");
    const status = useRef("");
    const joinDate = useRef("");
    const navigate = useNavigate();
    useEffect(() => {
        if (id) {
            axios.get(`http://localhost:8000/clients/${id}`).then((response) => {
                setData(response.data);
                name.current.value = response.data.name,
                    contactPerson.current.value = response.data.contactPerson,
                    email.current.value = response.data.email,
                    phone.current.value = response.data.phone,
                    address.current.value = response.data.address,
                    status.current.value = response.data.status,
                    joinDate.current.value = response.data.joinDate
            });
        }
    }, [id]);

    const addClient = async (e) => {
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
            if (id) {
                // Update existing client
                axios.put(`http://localhost:8000/clients/${id}`, clientData).then(() => {
                    Swal.fire({
                        title: "Great!",
                        text: "Your client successfully Updated!",
                        icon: "success"
                    });
                    navigate('/clients');
                });
            } else {
                // Add new client
                axios.post("http://localhost:8000/clients", clientData).then(() => {
                    alert("Client added successfully!");
                    navigate("/clients");
                });
            }
        } catch (error) {
            console.error("Error adding/updating client:", error);
        }
    };


    return (
        <div className="max-w-xl p-6 bg-white rounded-xl shadow-md border m-auto mt-10">
            <h2 className="text-xl font-semibold mb-6">Update Client</h2>


            <form className="space-y-4" onSubmit={addClient}>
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
                    <label className="block text-sm font-medium mb-1">Update Contact Person</label>
                    <input
                        type="text"
                        placeholder="Enter email address"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        ref={contactPerson}
                    />
                </div>


                <div>
                    <label className="block text-sm font-medium mb-1">Update Email</label>
                    <input
                        type="email"
                        placeholder="Enter department"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        ref={email}
                    />
                </div>


                <div>
                    <label className="block text-sm font-medium mb-1">Update Phone</label>
                    <input
                        type="tel"
                        placeholder="Enter employee role"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        ref={phone}
                    />
                </div>


                <div>
                    <label className="block text-sm font-medium mb-1">Update Address</label>
                    <input
                        type="text"
                        placeholder="Enter employee role"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        ref={address}
                    />
                </div>


                <div>
                    <label className="block text-sm font-medium mb-1">Update Status</label>
                    <select
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" ref={status}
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
                    Update Client
                </button>
            </form>
        </div>
    )
}
