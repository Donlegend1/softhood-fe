"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import api from "../../../lib/api";
import { FiArrowLeft } from "react-icons/fi";

interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export default function UserDetailPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const params = useParams(); // gets id from route
  const userId = params?.id as string;

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.get(`/users/${userId}`);
        setUser(res.data.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [userId]);

  if (loading)
    return (
      <div className='flex justify-center items-center h-full'>
        <div className='animate-spin rounded-full h-10 w-10 border-t-4  border-gray-200'></div>
      </div>
    );

  if (!user)
    return (
      <div className='text-center py-10 text-gray-500'>User not found.</div>
    );

  return (
    <div className='max-w-3xl mx-auto p-6'>
      <button
        onClick={() => router.back()}
        className='flex items-center gap-2 text-blue-600 hover:underline mb-6'
      >
        <FiArrowLeft /> Back
      </button>

      <div className='bg-white shadow-md rounded-2xl p-6'>
        <h2 className='text-2xl font-semibold mb-4'>{user.name}</h2>
        <div className='text-gray-700 space-y-2'>
          <p>
            <span className='font-medium'>Email:</span> {user.email}
          </p>
          <p>
            <span className='font-medium'>User ID:</span> {user.id}
          </p>
          <p>
            <span className='font-medium'>Created At:</span>{" "}
            {new Date(user.createdAt).toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
}
