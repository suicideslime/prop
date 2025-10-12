"use client";

import React, { useState, useMemo } from "react";
import {
  ChevronUp,
  ChevronDown,
  Search,
  UserPlus,
  Edit,
  Trash2,
  MoreHorizontal,
  Shield,
  User,
} from "lucide-react";
import { useUsers } from "@/hooks/useUsers";
import { useAuth } from "@/hooks/useAuth";
import DeleteModal from "@/components/deleteModal";
type UserType = {
  id: string;
  full_name: string;
  email: string;
  role: string;
  is_active: boolean;
};

const UserPage = () => {
  const { allUsers, isLoading: usersLoading, error,deleteUserMutation } = useUsers();
  const { user } = useAuth();
  const [selectedUser,setSelectedUser ]= React.useState<{ id: string; name: string } | null>(null);
  const handleDelete = ({id,name}:{id:string,name:string})=>{
      setSelectedUser({id,name})
  }
  const confirmDelete = async () => {
    if (selectedUser) {
      deleteUserMutation.mutate(selectedUser.id, {
        onSuccess: () => setSelectedUser(null),
      });
    } 
  }; 
  // ✅ Normalize into array
  const usersArray: UserType[] = Array.isArray(allUsers)
    ? allUsers
    : Array.isArray(allUsers?.data)
    ? allUsers.data
    : [];

  const [sortConfig, setSortConfig] = useState<{ key: keyof UserType; direction: "asc" | "desc" } | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 7; // 👈 change page size as needed

  // Stats
  const stats = {
    total: usersArray.length,
    active: usersArray.filter((u) => u.is_active).length,
    inactive: usersArray.filter((u) => !u.is_active).length,
    admins: usersArray.filter((u) => u.role === "ADMIN").length,
  };

  // Filter + Sort
  const sortedAndFilteredData = useMemo(() => {
    let filteredData = [...usersArray];

    if (searchTerm) {
      filteredData = filteredData.filter(
        (user) =>
          user.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (user.is_active ? "active" : "inactive")
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
      );
    }

    if (sortConfig) {
      filteredData.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];
        if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }

    return filteredData;
  }, [usersArray, searchTerm, sortConfig]);

  // ✅ Pagination
  const totalPages = Math.ceil(sortedAndFilteredData.length / pageSize);
  const paginatedData = sortedAndFilteredData.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const requestSort = (key: keyof UserType) => {
    let direction: "asc" | "desc" = "asc";
    if (sortConfig && sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  if (usersLoading) return <div>Loading users...</div>;
  if (error) return <div>Error loading users</div>;

  return (
    <div className="p-4 space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Total Users" value={stats.total} icon={<User />} />
        <StatCard label="Active Users" value={stats.active} icon={<ChevronUp />} />
        <StatCard label="Inactive Users" value={stats.inactive} icon={<ChevronDown />} />
        <StatCard label="Admins" value={stats.admins} icon={<Shield />} />
      </div>

      {/* Search */}
      <div className="flex items-center gap-2">
        <Search className="w-4 h-4 text-gray-500" />
        <input
          type="text"
          placeholder="Search users..."
          className="border p-2 rounded w-full"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1); // reset to first page when searching
          }}
        />
      </div>
           <DeleteModal
        open={!!selectedUser}
        onClose={() => setSelectedUser(null)}
        onConfirm={confirmDelete}
        userName={selectedUser?.name}
        isLoading={deleteUserMutation.isPending}
      />

      {/* Table */}
      <div className="overflow-x-auto border rounded-lg">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b">
              <Th label="Name" sortKey="full_name" requestSort={requestSort} sortConfig={sortConfig} />
              <Th label="Email" sortKey="email" requestSort={requestSort} sortConfig={sortConfig} />
              <Th label="Role" sortKey="role" requestSort={requestSort} sortConfig={sortConfig} />
              <Th label="Status" sortKey="is_active" requestSort={requestSort} sortConfig={sortConfig} />
              <th className="text-left p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((user) => (
              <tr key={user.id} className="border-b hover:bg-gray-50 text-left">
                <td className="p-3">{user.full_name}</td>
                <td className="p-3">{user.email}</td>
                <td className="p-3">{user.role}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      user.is_active ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                    }`}
                  >
                    {user.is_active ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="p-3 flex items-center gap-2">
                  <button className="p-1 hover:bg-gray-100 rounded">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="p-1 hover:bg-gray-100 rounded" onClick={()=>handleDelete({id:user.id,name:user.full_name})} >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button className="p-1 hover:bg-gray-100 rounded">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {paginatedData.length === 0 && (
          <div className="text-center p-4 text-gray-500">No users found</div>
        )}
      </div>

      {/* ✅ Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-4">
          <button
            className="px-3 py-1 border rounded disabled:opacity-50"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              className={`px-3 py-1 border rounded ${
                currentPage === i + 1 ? "bg-blue-500 text-white" : ""
              }`}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}

          <button
            className="px-3 py-1 border rounded disabled:opacity-50"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

const StatCard = ({ label, value, icon }: { label: string; value: number; icon: React.ReactNode }) => (
  <div className="bg-white p-4 rounded-lg shadow flex items-center gap-3">
    <div className="p-2 bg-gray-100 rounded">{icon}</div>
    <div>
      <div className="text-sm text-gray-500">{label}</div>
      <div className="text-xl font-semibold">{value}</div>
    </div>
  </div>
);

const Th = ({
  label,
  sortKey,
  requestSort,
  sortConfig,
}: {
  label: string;
  sortKey: keyof UserType;
  requestSort: (key: keyof UserType) => void;
  sortConfig: { key: keyof UserType; direction: "asc" | "desc" } | null;
}) => (
  <th
    className="text-left p-3 cursor-pointer select-none"
    onClick={() => requestSort(sortKey)}
  >
    <div className="flex items-center gap-1">
      {label}
      {sortConfig?.key === sortKey &&
        (sortConfig.direction === "asc" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />)}
    </div>
  </th>
);

export default UserPage;
