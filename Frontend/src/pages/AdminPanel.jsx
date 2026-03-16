import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

const AdminPanel = () => {
  const [memberships, setMemberships] = useState([]);
  const [selectedMember, setSelectedMember] = useState(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  
  const fetchMemberships = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:3000/api/membership");
      setMemberships(res.data.data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMemberships();
  }, []);

  
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this member?")) return;
    try {
      await axios.delete(`http://localhost:3000/api/membership/${id}`);
      setMemberships((prev) => prev.filter((m) => m._id !== id));
      if (selectedMember?._id === id) setSelectedMember(null);
    } catch (error) {
      console.error(error);
    }
  };

  // ✅ Toggle Detail
  const handleSelect = (member) => {
    setSelectedMember(
      selectedMember?._id === member._id ? null : member
    );
  };

  // ✅ Search Filter
  const filteredMembers = memberships.filter((m) =>
    m.memberName?.toLowerCase().includes(search.toLowerCase()) ||
    m.email?.toLowerCase().includes(search.toLowerCase()) ||
    String(m.receiptNumber || "").includes(search)
  );

  // ✅ Total Amount
  const totalAmount = memberships.reduce(
    (sum, m) => sum + parseFloat(m.membershipFee || 0),
    0
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6 w-full">

      {/* TITLE */}
      <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">
        Admin Membership Panel
      </h1>

      {loading ? (
        <p className="text-center text-lg animate-pulse">Loading...</p>
      ) : (
        <div className="space-y-8 w-full">

          {/* CARDS */}
          <div className="flex flex-wrap gap-6 w-full">
            
            <div className="flex-1 min-w-[250px] bg-white shadow-lg rounded-2xl p-6 text-center">
              <h2 className="text-gray-500 text-sm">Total Members</h2>
              <p className="text-3xl font-bold text-blue-600">
                {memberships.length}
              </p>
            </div>

            <div className="flex-1 min-w-[250px] bg-white shadow-lg rounded-2xl p-6 text-center">
              <h2 className="text-gray-500 text-sm">Total Amount</h2>
              <p className="text-3xl font-bold text-green-600">
                ₹{totalAmount.toLocaleString("en-IN")}
              </p>
            </div>

          </div>

          {/* SEARCH */}
          <input
            type="text"
            placeholder="Search by Receipt ID, Name or Email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-blue-400 shadow-sm transition"
          />

          {/* TABLE FULL WIDTH */}
          <div className="w-full bg-white shadow-xl rounded-2xl p-6">
            <div className="w-full overflow-x-auto max-h-[500px] overflow-y-auto rounded-xl">

              <table className="w-full text-sm text-left">
                <thead className="bg-gradient-to-r from-blue-600 to-indigo-600 sticky top-0">
                  <tr>
                    <th className="px-4 py-3">Receipt</th>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Mobile</th>
                    <th className="px-4 py-3">Amount</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3 text-center">Delete</th>
                  </tr>
                </thead>

                <tbody className="divide-y bg-white">
                  {filteredMembers.map((member) => (
                    <React.Fragment key={member._id}>
                      
                      {/* MAIN ROW */}
                      <tr
                        onClick={() => handleSelect(member)}
                        className="cursor-pointer hover:bg-blue-50 transition"
                      >
                        <td className="px-4 py-3 font-bold text-blue-600">
                          #{String(member.receiptNumber || 0).padStart(4, "0")}
                        </td>

                        <td className="px-4 py-3 font-semibold">
                          {member.memberName}
                        </td>

                        <td className="px-4 py-3">
                          {member.email}
                        </td>

                        <td className="px-4 py-3">
                          {member.mobile}
                        </td>

                        <td className="px-4 py-3 font-semibold text-green-600">
                          ₹{parseFloat(member.membershipFee || 0).toLocaleString("en-IN")}
                        </td>

                        <td className="px-4 py-3">
                          {new Date(member.createdAt).toLocaleDateString("en-IN")}
                        </td>

                        <td
                          className="px-4 py-3 text-center"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(member._id);
                          }}
                        >
                          <span className="text-red-500 hover:text-red-700 text-lg cursor-pointer">
                            🗑
                          </span>
                        </td>
                      </tr>

                      {/* DETAIL ROW */}
                      {selectedMember?._id === member._id && (
                        <tr>
                          <td colSpan="7" className="bg-gray-50 p-6">
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className="grid md:grid-cols-2 gap-6"
                            >
                              <div className="flex justify-center">
                                <img
                                  src={member.image || "/default-avatar.png"}
                                  alt=""
                                  className="w-32 h-32 object-cover rounded-xl border-2 border-blue-500"
                                />
                              </div>

                              <div className="space-y-2 text-sm">
                                <p><strong>Father:</strong> {member.fatherName || "N/A"}</p>
                                <p><strong>District:</strong> {member.district || "N/A"}</p>
                                <p><strong>State:</strong> {member.state || "N/A"}</p>
                                <p><strong>Membership Type:</strong> {member.membershipType || "N/A"}</p>
                                <p><strong>Fee:</strong> ₹{parseFloat(member.membershipFee || 0).toLocaleString("en-IN")}</p>
                                <p><strong>Created:</strong> {new Date(member.createdAt).toLocaleDateString("en-IN")}</p>
                              </div>
                            </motion.div>
                          </td>
                        </tr>
                      )}

                    </React.Fragment>
                  ))}
                </tbody>
              </table>

              {filteredMembers.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No Members Found
                </div>
              )}

            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default AdminPanel;