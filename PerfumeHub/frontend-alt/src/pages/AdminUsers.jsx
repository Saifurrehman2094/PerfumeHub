import { useState, useEffect } from 'react';
import { adminService } from '../services/adminService';
import { formatDate } from '../utils/helpers';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const data = await adminService.getAllUsers();
      setUsers(data.data.users);
    } catch (error) {
      console.error('Error loading users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = async (userId, role) => {
    try {
      await adminService.updateUserRole(userId, role);
      loadUsers();
    } catch (error) {
      alert('ROLE UPDATE FAILED');
    }
  };

  const handleToggleStatus = async (userId) => {
    try {
      await adminService.toggleUserStatus(userId);
      loadUsers();
    } catch (error) {
      alert('STATUS TOGGLE FAILED');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-white text-2xl font-mono animate-pulse">LOADING...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-5xl font-bold text-white mb-8 tracking-widest border-l-4 border-primary-600 pl-4">
        » ALL USERS ({users.length})
      </h1>

      <div className="card-dark overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-dark-700">
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">User</th>
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Email</th>
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Phone</th>
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Role</th>
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Joined</th>
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Status</th>
                <th className="text-left p-4 text-dark-400 uppercase tracking-wider text-xs">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b border-dark-800 hover:bg-dark-800">
                  <td className="p-4">
                    <div className="text-white font-semibold">{user.name}</div>
                    <div className="text-dark-400 text-xs">ID: {user.id}</div>
                  </td>
                  <td className="p-4 text-dark-300 font-mono text-sm">{user.email}</td>
                  <td className="p-4 text-dark-300 font-mono text-sm">{user.phone || 'N/A'}</td>
                  <td className="p-4">
                    <select
                      value={user.role}
                      onChange={(e) => handleRoleChange(user.id, e.target.value)}
                      className={`px-3 py-1 text-xs font-semibold cursor-pointer border-0 ${
                        user.role === 'ADMIN'
                          ? 'bg-purple-900 text-purple-300'
                          : 'bg-blue-900 text-blue-300'
                      }`}
                    >
                      <option value="CUSTOMER">CUSTOMER</option>
                      <option value="ADMIN">ADMIN</option>
                    </select>
                  </td>
                  <td className="p-4 text-dark-300 text-sm">{formatDate(user.createdAt)}</td>
                  <td className="p-4">
                    <button
                      onClick={() => handleToggleStatus(user.id)}
                      className={`px-3 py-1 text-xs font-semibold ${
                        user.isActive
                          ? 'bg-green-900 text-green-300'
                          : 'bg-red-900 text-red-300'
                      }`}
                    >
                      {user.isActive ? 'ACTIVE' : 'INACTIVE'}
                    </button>
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => handleToggleStatus(user.id)}
                      className="text-primary-500 hover:text-primary-400 font-semibold uppercase tracking-wider text-sm"
                    >
                      TOGGLE
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;
