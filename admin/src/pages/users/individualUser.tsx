"use client";

import React, { useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useUsers } from "@/hooks/useUsers";
import { useEffect } from "react";
import {
  ChevronLeft,
  User,
  Mail,
  Shield,
  CheckCircle,
  AlertCircle,
  Trash2,
  Calendar,
  Home,
  Phone,
} from "lucide-react";
import DeleteModal from "@/components/deleteModal";
import { useSidebar } from "@/context/sideBarContext";


type UserType = {
  id: string;
  full_name: string;
  email: string;
  role: string;
  is_active: boolean;
  created_at: string;
  avatar_url: string | null;
  phone_number: string | null;
  profile: Array<{
    id: string;
    full_name: string;
    email: string;
    image: string;
  }>;
  properties: Array<{
    id: string;
    title: string;
    location: string;
    price_per_night: number;
    bedrooms: number;
    bathrooms: number;
    images: string[];
  }>;
};

// Skeleton component
const Skeleton = ({ className = "" }) => (
  <div className={`bg-gray-200 animate-pulse rounded ${className}`} />
);

// Detail skeleton
const UserDetailSkeleton = () => (
  <div className="space-y-6">
    {/* Header Skeleton */}
    <div className="bg-white rounded-xl border border-gray-100 p-8">
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-start gap-4 flex-1">
          <Skeleton className="w-24 h-24 rounded-xl" />
          <div className="flex-1">
            <Skeleton className="h-8 w-48 mb-2" />
            <Skeleton className="h-4 w-64 mb-2" />
            <Skeleton className="h-4 w-40" />
          </div>
        </div>
        <div className="flex gap-2">
          <Skeleton className="w-10 h-10 rounded-lg" />
          <Skeleton className="w-10 h-10 rounded-lg" />
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        <Skeleton className="h-8 w-24 rounded-full" />
        <Skeleton className="h-8 w-24 rounded-full" />
      </div>
    </div>

    {/* Info Cards Skeleton */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="bg-white rounded-xl border border-gray-100 p-6">
          <Skeleton className="h-4 w-24 mb-3" />
          <Skeleton className="h-6 w-40" />
        </div>
      ))}
    </div>

    {/* Properties Skeleton */}
    <div>
      <Skeleton className="h-7 w-32 mb-4" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[...Array(2)].map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-xl border border-gray-100 overflow-hidden"
          >
            <Skeleton className="w-full h-40" />
            <div className="p-4 space-y-2">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-4 w-24" />
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const UserDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const {isCollapsedDesktop} = useSidebar()
  const navigate = useNavigate();
  const { allUsers, isLoading, deleteUserMutation,error } = useUsers();
  const [selectedUser, setSelectedUser] = React.useState<{
    id: string;
    name: string;
  } | null>(null);

  const handleDelete = ({ id, name }: { id: string; name: string }) => {
    setSelectedUser({ id, name });
  };

  const confirmDelete = async () => {
    if (selectedUser) {
      deleteUserMutation.mutate(selectedUser.id, {
        onSuccess: () => {
          setSelectedUser(null);
          navigate("/users");
        },
      });
    }
  };

  const usersArray: UserType[] = useMemo(() => {
    if (Array.isArray(allUsers)) {
      return allUsers;
    } else if (Array.isArray(allUsers?.data)) {
      return allUsers.data;
    }
    return [];
  }, [allUsers]);

  const user = useMemo(() => {
    return usersArray.find((u) => u.id === id);
  }, [usersArray, id]);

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
    <div>
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
        <p className="text-red-900 font-semibold">
          Error loading Page Redirecting to login...
        </p>
      </div>
    </div>
  );
}

  if (isLoading) {
    return (
      <div  className={`flex flex-col justify-center items-center min-h-screen p-4
    ${
      isCollapsedDesktop
        ? 'w-[180vh] sm:w-[120vh] md:w-[140vh] lg:w-[200vh] xl:w-[190vh] 2xl:w-[190vh]'
        : 'w-[170vh] sm:w-[90vh] md:w-[120vh] lg:w-[150vh] xl:w-[165vh] 2xl:w-[165vh]'
    }
  `}>
        <div className=" mx-auto space-y-6">
          <div className="mb-6">
            <Skeleton className="h-10 w-24 rounded-lg" />
          </div>
          <UserDetailSkeleton />
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div  className={`flex flex-col justify-center items-center min-h-screen p-4
    ${
      isCollapsedDesktop
        ? 'w-[180vh] sm:w-[120vh] md:w-[140vh] lg:w-[200vh] xl:w-[190vh] 2xl:w-[190vh]'
        : 'w-[170vh] sm:w-[90vh] md:w-[120vh] lg:w-[150vh] xl:w-[165vh] 2xl:w-[165vh]'
    }
  `}>
        <div className="bg-red-50 border border-red-200 rounded-xl p-8 text-center max-w-md">
          <AlertCircle className="w-12 h-12 text-red-600 mx-auto mb-4" />
          <p className="text-xl font-semibold text-red-900">User Not Found</p>
          <p className="text-red-700 mt-2">
            The user you're looking for doesn't exist.
          </p>
          <button
            onClick={() => navigate("/users")}
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
          >
            Back to Users
          </button>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div  className={`flex flex-col justify-center items-center min-h-screen p-4
    ${
      isCollapsedDesktop
        ? 'w-[180vh] sm:w-[120vh] md:w-[140vh] lg:w-[200vh] xl:w-[190vh] 2xl:w-[190vh]'
        : 'w-[170vh] sm:w-[90vh] md:w-[120vh] lg:w-[150vh] xl:w-[165vh] 2xl:w-[165vh]'
    }
  `}>
      <div className="w-full mx-auto space-y-6">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 p-2 hover:bg-white rounded-lg transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600" />
          <span className="text-gray-700 font-medium">Back</span>
        </button>

        {/* Header Card */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-start gap-6">
              <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center flex-shrink-0 overflow-hidden">
                {user.avatar_url ? (
                  <img
                    src={user.avatar_url}
                    alt={user.full_name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-12 h-12 text-white" />
                )}
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  {user.full_name}
                </h1>
                <p className="text-gray-600 mt-1 flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  {user.email}
                </p>
                {user.phone_number && (
                  <p className="text-gray-600 mt-1 flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    {user.phone_number}
                  </p>
                )}
              </div>
            </div>
            <div>
              <button
                className="p-2 hover:bg-red-100 rounded-lg transition-colors text-red-600"
                onClick={() =>
                  handleDelete({ id: user.id, name: user.full_name })
                }
                title="Delete"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Status Badges */}
          <div className="flex flex-wrap gap-3">
            <span
              className={`px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 ${
                user.role === "ADMIN"
                  ? "bg-purple-100 text-purple-800 border border-purple-200"
                  : "bg-blue-100 text-blue-800 border border-blue-200"
              }`}
            >
              <Shield className="w-4 h-4" />
              {user.role}
            </span>
            <span
              className={`px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 ${
                user.is_active
                  ? "bg-green-100 text-green-800 border border-green-200"
                  : "bg-red-100 text-red-800 border border-red-200"
              }`}
            >
              {user.is_active ? (
                <>
                  <CheckCircle className="w-4 h-4" />
                  Active
                </>
              ) : (
                <>
                  <AlertCircle className="w-4 h-4" />
                  Inactive
                </>
              )}
            </span>
          </div>
        </div>

        {/* Info Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* User ID Card */}
          <div className="group bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-gray-200 transition-all p-6 overflow-hidden relative">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-cyan-500" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <User className="w-4 h-4 text-gray-400" />
                <p className="text-sm font-medium text-gray-600">User ID</p>
              </div>
              <p className="text-lg font-bold text-gray-900 font-mono break-all">
                {user.id}
              </p>
            </div>
          </div>

          {/* Email Card */}
          <div className="group bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-gray-200 transition-all p-6 overflow-hidden relative">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 to-emerald-500" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <Mail className="w-4 h-4 text-gray-400" />
                <p className="text-sm font-medium text-gray-600">Email</p>
              </div>
              <p className="text-lg font-semibold text-gray-900 break-all">
                {user.email}
              </p>
            </div>
          </div>

          {/* Role Card */}
          <div className="group bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-gray-200 transition-all p-6 overflow-hidden relative">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-4 h-4 text-gray-400" />
                <p className="text-sm font-medium text-gray-600">Role</p>
              </div>
              <p className="text-lg font-semibold text-gray-900">{user.role}</p>
              <p className="text-xs text-gray-500 mt-1">
                {user.role === "ADMIN"
                  ? "Full platform access"
                  : "Standard user access"}
              </p>
            </div>
          </div>

          {/* Account Status Card */}
          <div className="group bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-gray-200 transition-all p-6 overflow-hidden relative">
            <div
              className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${
                user.is_active
                  ? "from-green-500 to-emerald-500"
                  : "from-red-500 to-orange-500"
              }`}
            />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                {user.is_active ? (
                  <CheckCircle className="w-4 h-4 text-green-600" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-red-600" />
                )}
                <p className="text-sm font-medium text-gray-600">
                  Account Status
                </p>
              </div>
              <p
                className={`text-lg font-semibold ${
                  user.is_active ? "text-green-700" : "text-red-700"
                }`}
              >
                {user.is_active ? "Active" : "Inactive"}
              </p>
            </div>
          </div>

          {/* Member Since Card */}
          <div className="group bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-gray-200 transition-all p-6 overflow-hidden relative">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 to-orange-500" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-4 h-4 text-gray-400" />
                <p className="text-sm font-medium text-gray-600">
                  Member Since
                </p>
              </div>
              <p className="text-lg font-semibold text-gray-900">
                {formatDate(user.created_at)}
              </p>
            </div>
          </div>

          {/* Properties Count Card */}
          <div className="group bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-gray-200 transition-all p-6 overflow-hidden relative">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-blue-500" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <Home className="w-4 h-4 text-gray-400" />
                <p className="text-sm font-medium text-gray-600">
                  Properties Listed
                </p>
              </div>
              <p className="text-lg font-semibold text-gray-900">
                {user.properties.length}
              </p>
            </div>
          </div>
        </div>

        {/* Profile Section */}
        {user.profile && user.profile.length > 0 && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Profile Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {user.profile.map((profile) => (
                <div key={profile.id} className="space-y-4">
                  {profile.image && (
                    <div className="rounded-lg overflow-hidden border border-gray-200">
                      <img
                        src={profile.image}
                        alt={profile.full_name}
                        className="w-full h-48 object-cover"
                      />
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-medium text-gray-600">
                      Full Name
                    </p>
                    <p className="text-lg font-semibold text-gray-900">
                      {profile.full_name}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Email</p>
                    <p className="text-gray-700">{profile.email}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Properties Section */}
        {user.properties && user.properties.length > 0 && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Properties Listed
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {user.properties.map((property) => (
                <div
                  key={property.id}
                  className="rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
                >
                  {property.images && property.images.length > 0 && (
                    <img
                      src={property.images[0]}
                      alt={property.title}
                      className="w-full h-40 object-cover"
                    />
                  )}
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {property.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">
                      {property.location}
                    </p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Price per Night</span>
                        <span className="font-semibold text-gray-900">
                          ₦{property.price_per_night.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">
                          Bedrooms/Bathrooms
                        </span>
                        <span className="font-semibold text-gray-900">
                          {property.bedrooms}bd / {property.bathrooms}ba
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty Properties State */}
        {(!user.properties || user.properties.length === 0) && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-12 text-center">
            <Home className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 font-medium">No properties listed</p>
            <p className="text-sm text-gray-400 mt-1">
              This user hasn't listed any properties yet
            </p>
          </div>
        )}

        {/* Delete Modal */}
        <DeleteModal
          open={!!selectedUser}
          onClose={() => setSelectedUser(null)}
          onConfirm={confirmDelete}
          userName={selectedUser?.name}
          isLoading={deleteUserMutation.isPending}
          name="User"
        />
      </div>
    </div>
  );
};

export default UserDetailPage;
