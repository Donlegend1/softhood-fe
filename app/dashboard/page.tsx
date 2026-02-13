"use client";

import { useEffect, useState } from "react";
import api from "../lib/api";
import { StatCard } from "../Components/StatCard";
import Table from "../Components/Table";
import { useAuth } from "../lib/auth/AuthProvider";

const userColumns = [
  { key: "S/N", label: "S/N" },
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
];

export default function Dashboard() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const handleFetchUsers = async () => {
    try {
      const response = await api.get("/users");
      setUsers(response.data?.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleFetchUsers();
  }, []);

  if (loading) {
    return <p className='text-gray-500'>Loading dashboard...</p>;
  }

  return (
    <div className='space-y-8'>
      {/* Stats Section */}
      <div>
        <p>
          {" "}
          Welcome <span className='font-semibold'>{user?.name}</span>
        </p>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6 p-5'>
        <StatCard title='Total Users' value={users.length} />
        <StatCard title='Active Users' value={users.length} />
        <StatCard title='Admins' value={1} />
      </div>

      {/* Users Table */}

      <Table
        title='Users'
        columns={userColumns}
        data={users}
        onEdit={(user) => console.log("edit", user)}
        onDelete={(user) => console.log("delete", user)}
      />
    </div>
  );
}
