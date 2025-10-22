"use client";

import React, { useState, useMemo,useEffect } from "react";
import {
  Search,
  Trash2,
  Eye,
  Users as UsersIcon,
  CheckCircle,
  AlertCircle,
  Shield,
  User,
} from "lucide-react";
import { useUsers } from "@/hooks/useUsers";
import { useAuth } from "@/hooks/useAuth";
import DeleteModal from "@/components/deleteModal";
import { useNavigate } from "react-router-dom";
import { useSidebar } from "@/context/sideBarContext";

type UserType = {
  id: string;
  full_name: string;
  email: string;
  role: string;
  is_active: boolean;
  avatar_url:string
};

// Skeleton component
const Skeleton = ({ className = "" }) => (
  <div className={`bg-gray-200 animate-pulse rounded ${className}`} />
);

// Stats skeleton
const StatsSkeleton = () => (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
    {[...Array(4)].map((_, i) => (
      <div key={i} className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <Skeleton className="w-10 h-10 rounded-lg" />
          <div className="flex-1">
            <Skeleton className="h-3 w-24 mb-2" />
            <Skeleton className="h-6 w-16" />
          </div>
        </div>
      </div>
    ))}
  </div>
);

// User card skeleton
const UserCardSkeleton = () => (
  <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-4">
    <div className="flex items-start justify-between">
      <div className="flex-1">
        <Skeleton className="h-5 w-32 mb-2" />
        <Skeleton className="h-4 w-40" />
      </div>
      <div className="flex gap-2">
        {[...Array(3)].map((_, i) => (
          <Skeleton key={i} className="w-9 h-9 rounded-lg" />
        ))}
      </div>
    </div>
    <div className="flex gap-3">
      <Skeleton className="h-6 w-20 rounded-full" />
      <Skeleton className="h-6 w-20 rounded-full" />
    </div>
  </div>
);

// Users list skeleton
const UsersListSkeleton = () => (
  <div className="space-y-4">
    {[...Array(7)].map((_, i) => (
      <UserCardSkeleton key={i} />
    ))}
  </div>
);

// Enhanced Stat Card Component
const StatCard = ({ label, value, icon: Icon, bgGradient, iconBg }) => (
  <div className="group bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-gray-200 transition-all duration-300 p-6 overflow-hidden relative">
    {/* Gradient background on hover */}
    <div className={`absolute inset-0 bg-gradient-to-br ${bgGradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

    {/* Top accent line */}
    <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${bgGradient}`} />

    <div className="relative z-10 flex items-center gap-4">
      <div className={`p-3 rounded-lg ${iconBg} group-hover:scale-110 transition-transform duration-300`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium text-gray-600">{label}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  </div>
);

const UserPage = () => {
  const { allUsers, isLoading: usersLoading,error , deleteUserMutation } = useUsers();
  const navigate = useNavigate()
  const {isCollapsedDesktop} = useSidebar()
  const { user } = useAuth();
  const [selectedUser, setSelectedUser] = React.useState<{ id: string; name: string } | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState<{ key: keyof UserType; direction: "asc" | "desc" } | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 4;

  const handleDelete = ({ id, name }: { id: string; name: string }) => {
    setSelectedUser({ id, name });
  };

  const confirmDelete = async () => {
    if (selectedUser) {
      deleteUserMutation.mutate(selectedUser.id, {
        onSuccess: () => setSelectedUser(null),
      });
    }
  };

  const usersArray: UserType[] = Array.isArray(allUsers)
    ? allUsers
    : Array.isArray(allUsers?.data)
    ? allUsers.data
    : [];

  const stats = {
    total: usersArray.length,
    active: usersArray.filter((u) => u.is_active).length,
    inactive: usersArray.filter((u) => !u.is_active).length,
    admins: usersArray.filter((u) => u.role === "ADMIN").length,
  };

  const sortedAndFilteredData = useMemo(() => {
    let filteredData = [...usersArray];

    if (searchTerm) {
      filteredData = filteredData.filter(
        (userItem) =>
          userItem.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          userItem.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          userItem.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (userItem.is_active ? "active" : "inactive")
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

  if (usersLoading) {
    return (
      <div className="w-[170vh]  sm:w-[90vh] md:w-[120vh] lg:w-[150vh] xl:w-[165vh]  2xl:w-[165vh]  p-4 space-y-6">
        <StatsSkeleton />
        <div className="bg-white rounded-xl border border-gray-100 p-4">
          <Skeleton className="h-10 w-full" />
        </div>
        <UsersListSkeleton />
      </div>
    );
  }

  useEffect(() => {
  if (error) {
    const timeout = setTimeout(() => {
      window.location.href = `${import.meta.env.VITE_FRONTEND_URL}`;
    }, 10000);

    return () => clearTimeout(timeout);
  }
}, [error]);

if (error) {
  return (
    <div  className={`flex flex-col justify-center items-center min-h-screen p-4
    ${
      isCollapsedDesktop
        ? 'w-[180vh] sm:w-[120vh] md:w-[140vh] lg:w-[200vh] xl:w-[190vh] 2xl:w-[190vh]'
        : 'w-[170vh] sm:w-[90vh] md:w-[120vh] lg:w-[150vh] xl:w-[165vh] 2xl:w-[165vh]'
    }
  `}>
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
        <p className="text-red-900 font-semibold">
          Error loading Page Redirecting to login...
        </p>
      </div>
    </div>
  );
}


  return (
    <div  className={`flex flex-col justify-center items-center min-h-screen 2xl:mt-[-8rem] 
    ${
      isCollapsedDesktop
        ? 'w-[180vh] sm:w-[120vh] md:w-[140vh] lg:w-[200vh] xl:w-[190vh] 2xl:w-[190vh]'
        : 'w-[170vh] sm:w-[90vh] md:w-[120vh] lg:w-[150vh] xl:w-[165vh] 2xl:w-[165vh]'
    }
  `}>
      <div className="w-full mt-1">
        <h1 className="font-bold text-black mb-2 text-3xl">Users</h1>
      </div>
      {/* Stats */}
      <div className=" w-full grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard 
          label="Total Users" 
          value={stats.total} 
          icon={UsersIcon}
          bgGradient="from-blue-500 to-cyan-500"
          iconBg="bg-gradient-to-br from-blue-500 to-cyan-600"
        />
        <StatCard 
          label="Active Users" 
          value={stats.active} 
          icon={CheckCircle}
          bgGradient="from-green-500 to-emerald-500"
          iconBg="bg-gradient-to-br from-green-500 to-emerald-600"
        />
        <StatCard 
          label="Inactive Users" 
          value={stats.inactive} 
          icon={AlertCircle}
          bgGradient="from-yellow-500 to-orange-500"
          iconBg="bg-gradient-to-br from-yellow-500 to-orange-600"
        />
        <StatCard 
          label="Admins" 
          value={stats.admins} 
          icon={Shield}
          bgGradient="from-purple-500 to-pink-500"
          iconBg="bg-gradient-to-br from-purple-500 to-pink-600"
        />
      </div>

      {/* Search */}
      <div className=" w-full my-4 bg-white rounded-xl border border-gray-100 shadow-sm p-4">
        <div className="flex items-center gap-3">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search users..."
            className="flex-1 outline-none focus:ring-0 bg-transparent text-gray-900"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

      <DeleteModal
        open={!!selectedUser}
        onClose={() => setSelectedUser(null)}
        onConfirm={confirmDelete}
        userName={selectedUser?.name}
        isLoading={deleteUserMutation.isPending}
      />

      {/* User Cards */}
      <div className=" w-full space-y-4 mt-2">
        {paginatedData.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-96 bg-white rounded-lg border border-gray-200">
            <UsersIcon className="w-12 h-12 text-gray-300 mb-3" />
            <p className="text-gray-500 text-lg font-medium">No users found</p>
            <p className="text-gray-400 text-sm mt-1">Try adjusting your search criteria</p>
          </div>
        ) : (
          paginatedData.map((userItem) => (
            <div
              key={userItem.id}
              className=" w-full bg-white rounded-lg border border-gray-200 hover:bg-gray-50 hover:border-blue-400 hover:shadow-md transition-all p-6 cursor-pointer"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                {/* User Info */}
                <div className="flex items-center gap-3 flex-1 ">

                   {userItem.avatar_url ? (
                                   <img
                                     src={userItem.avatar_url}
                                     alt={userItem.full_name}
                                     className="w-12 h-12  object-cover"
                                   />
                                 ) : (
                                   <User className="w-12 h-12 text-blue" />
                                 )}
                  <div className="min-w-0">
                    <p className="font-semibold text-gray-900">{userItem.full_name}</p>
                    <p className="text-xs text-gray-600 truncate">{userItem.email}</p>
                  </div>
                </div>

                {/* Role & Status Badges */}
                <div className="flex items-center gap-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      userItem.role === "ADMIN"
                        ? "bg-purple-100 text-purple-800 border border-purple-200"
                        : "bg-blue-100 text-blue-800 border border-blue-200"
                    }`}
                  >
                    {userItem.role}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${
                      userItem.is_active
                        ? "bg-green-100 text-green-800 border border-green-200"
                        : "bg-red-100 text-red-800 border border-red-200"
                    }`}
                  >
                    {userItem.is_active ? (
                      <>
                        <CheckCircle className="w-3 h-3" />
                        Active
                      </>
                    ) : (
                      <>
                        <AlertCircle className="w-3 h-3" />
                        Inactive
                      </>
                    )}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-blue-100 rounded-lg transition-colors text-blue-600" title="View" onClick={()=>navigate(`/user/${userItem.id}`)}>
                    <Eye className="w-4 h-4" />
                  </button>
                 
                  <button
                    className="p-2 hover:bg-red-100 rounded-lg transition-colors text-red-600"
                    onClick={() => handleDelete({ id: userItem.id, name: userItem.full_name })}
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-4 flex-wrap">
          <button
            className="px-3 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors font-medium text-sm"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              className={`px-3 py-2 border rounded-lg transition-all font-medium text-sm ${
                currentPage === i + 1
                  ? "bg-blue-600 text-white border-blue-600"
                  : "border-gray-300 hover:bg-gray-50"
              }`}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}

          <button
            className="px-3 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors font-medium text-sm"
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

export default UserPage;