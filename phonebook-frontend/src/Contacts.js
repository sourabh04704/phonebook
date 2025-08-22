// src/Contacts.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Contacts({ setToken }) {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          navigate("/login");
          return;
        }

        const response = await axios.get("http://127.0.0.1:8000/api/contacts/", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setContacts(response.data);
      } catch (err) {
        setError("Failed to load contacts. Please login again.");
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null); // <-- update App state
    navigate("/login");
  };

  // Filter contacts by search input
  const filteredContacts = contacts.filter((c) =>
    c.full_name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <p className="text-lg text-gray-600 animate-pulse">Loading contacts...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 md:mb-0">
          📒 My Contacts
        </h1>
        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-5 py-2 rounded-xl font-semibold hover:bg-red-700 transition duration-300"
        >
          Logout
        </button>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="🔍 Search contacts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/2 px-4 py-2 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
      </div>

      {/* Error */}
      {error && (
        <p className="text-red-600 bg-red-50 border border-red-200 rounded-md p-3 mb-6">
          {error}
        </p>
      )}

      {/* Contacts Grid */}
      {filteredContacts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredContacts.map((contact) => (
            <div
              key={contact.id}
              className="bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition duration-300 transform hover:-translate-y-1"
            >
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                {contact.full_name}
              </h2>
              <p className="text-gray-600">📞 {contact.phone_number}</p>
              <p className="text-gray-600">📍 {contact.location}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-600 text-center mt-10">
          No contacts found. Try a different search.
        </p>
      )}
    </div>
  );
}

export default Contacts;
