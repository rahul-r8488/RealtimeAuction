import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../hooks/useAuth';
import { ShieldCheck, Trash2, StopCircle, Pencil, X, Save, Users, AlertCircle, UserCheck, UserX } from 'lucide-react';
import { Link } from 'react-router-dom';

/* ─────────── Edit Modal ─────────── */
const EditAuctionModal = ({ auction, onClose, onSave }) => {
  const [form, setForm] = useState({
    title: auction.title || '',
    description: auction.description || '',
    startingBid: auction.startingBid || 0,
    currentBid: auction.currentBid || 0,
    imageUrl: auction.imageUrl || '',
    endTime: auction.endTime ? new Date(auction.endTime).toISOString().slice(0, 16) : '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        startingBid: Number(form.startingBid),
        currentBid: Number(form.currentBid),
      };
      const res = await api.put(`/auctions/${auction._id}`, payload);
      onSave(res.data);
    } catch (err) {
      alert(err.response?.data?.msg || 'Error updating auction.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="relative w-full max-w-2xl border-2 border-ink bg-paper p-8 shadow-lg max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-neutral-500 hover:text-ink"
        >
          <X size={20} />
        </button>

        <div className="mb-6">
          <p className="font-mono text-xs uppercase tracking-widest text-editorial font-semibold">
            Admin Edit Mode
          </p>
          <h2 className="font-serif text-2xl font-black mt-1">Edit Auction Lot</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block font-mono text-xs uppercase tracking-widest text-neutral-600 mb-1">
              Title
            </label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              className="w-full border border-ink bg-paper px-4 py-3 font-serif text-lg focus:outline-none focus:ring-2 focus:ring-editorial"
              required
            />
          </div>

          <div>
            <label className="block font-mono text-xs uppercase tracking-widest text-neutral-600 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={4}
              className="w-full border border-ink bg-paper px-4 py-3 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-editorial resize-y"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-xs uppercase tracking-widest text-neutral-600 mb-1">
                Starting Bid (₹)
              </label>
              <input
                type="number"
                name="startingBid"
                value={form.startingBid}
                onChange={handleChange}
                className="w-full border border-ink bg-paper px-4 py-3 font-mono focus:outline-none focus:ring-2 focus:ring-editorial"
                min="1"
                required
              />
            </div>
            <div>
              <label className="block font-mono text-xs uppercase tracking-widest text-neutral-600 mb-1">
                Current Bid (₹)
              </label>
              <input
                type="number"
                name="currentBid"
                value={form.currentBid}
                onChange={handleChange}
                className="w-full border border-ink bg-paper px-4 py-3 font-mono focus:outline-none focus:ring-2 focus:ring-editorial"
                min="1"
                required
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-xs uppercase tracking-widest text-neutral-600 mb-1">
              Image URL
            </label>
            <input
              name="imageUrl"
              value={form.imageUrl}
              onChange={handleChange}
              className="w-full border border-ink bg-paper px-4 py-3 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-editorial"
            />
            {form.imageUrl && (
              <img
                src={form.imageUrl}
                alt="Preview"
                className="mt-2 h-32 w-full object-cover border border-ink/20"
                onError={(e) => (e.target.style.display = 'none')}
              />
            )}
          </div>

          <div>
            <label className="block font-mono text-xs uppercase tracking-widest text-neutral-600 mb-1">
              End Time
            </label>
            <input
              type="datetime-local"
              name="endTime"
              value={form.endTime}
              onChange={handleChange}
              className="w-full border border-ink bg-paper px-4 py-3 font-mono focus:outline-none focus:ring-2 focus:ring-editorial"
              required
            />
          </div>

          <div className="flex gap-3 pt-4 border-t border-ink">
            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-ink text-paper px-6 py-3 font-mono text-xs uppercase tracking-widest font-semibold hover:bg-neutral-800 transition-colors"
            >
              <Save size={14} /> Save Changes
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 border border-ink bg-paper text-ink px-6 py-3 font-mono text-xs uppercase tracking-widest font-semibold hover:bg-neutral-100 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* ─────────── Admin Page ─────────── */
const AdminPage = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('auctions');
  const [auctions, setAuctions] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [editingAuction, setEditingAuction] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [auctionsRes, usersRes] = await Promise.all([
        api.get('/auctions'),
        api.get('/auth/users'),
      ]);
      setAuctions(auctionsRes.data);
      setUsers(usersRes.data);
    } catch (err) {
      setError('Failed to fetch admin data.');
    } finally {
      setLoading(false);
    }
  };

  const showMsg = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(''), 4000);
  };

  const showErr = (text) => {
    setError(text);
    setTimeout(() => setError(''), 4000);
  };

  const handleDeleteAuction = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete auction: "${title}"?`)) return;
    try {
      await api.delete(`/auctions/${id}`);
      showMsg(`Deleted auction "${title}" successfully.`);
      setAuctions((prev) => prev.filter((a) => a._id !== id));
    } catch (err) {
      showErr(err.response?.data?.msg || 'Error deleting auction.');
    }
  };

  const handleEndAuction = async (id, title) => {
    if (!window.confirm(`Are you sure you want to end auction "${title}" early?`)) return;
    try {
      const res = await api.post(`/auctions/${id}/end`);
      showMsg(`Auction "${title}" ended.`);
      setAuctions((prev) => prev.map((a) => (a._id === id ? res.data : a)));
    } catch (err) {
      showErr(err.response?.data?.msg || 'Error ending auction.');
    }
  };

  const handleSaveEdit = (updatedAuction) => {
    setAuctions((prev) =>
      prev.map((a) => (a._id === updatedAuction._id ? updatedAuction : a))
    );
    setEditingAuction(null);
    showMsg(`Updated "${updatedAuction.title}" successfully.`);
  };

  const handleDeleteUser = async (id, username) => {
    if (!window.confirm(`Are you sure you want to delete user account: "${username}"?`)) return;
    try {
      await api.delete(`/auth/users/${id}`);
      showMsg(`Deleted user "${username}" successfully.`);
      setUsers((prev) => prev.filter((u) => u._id !== id));
    } catch (err) {
      showErr(err.response?.data?.msg || 'Error deleting user.');
    }
  };

  const handleToggleAdminRole = async (id, username) => {
    try {
      const res = await api.put(`/auth/users/${id}/role`);
      showMsg(res.data.msg);
      setUsers((prev) =>
        prev.map((u) => (u._id === id ? { ...u, isAdmin: !u.isAdmin } : u))
      );
    } catch (err) {
      showErr(err.response?.data?.msg || 'Error modifying user role.');
    }
  };

  if (!user || !user.isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper text-ink">
        <div className="max-w-md border border-ink p-8 text-center bg-paper shadow-md">
          <AlertCircle size={40} className="mx-auto mb-4 text-editorial" />
          <h2 className="font-serif text-2xl font-bold">Access Denied</h2>
          <p className="mt-2 text-sm text-neutral-600">
            You must be logged in as an Administrator to access this desk.
          </p>
          <Link to="/login" className="btn-primary mt-6 inline-block">
            Login as Admin
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper py-10 text-ink">
      <div className="mx-auto max-w-screen-xl px-4">
        {/* Header */}
        <div className="mb-8 border-b-4 border-double border-ink pb-6 flex flex-col sm:flex-row justify-between sm:items-end gap-4">
          <div>
            <div className="flex items-center gap-2 text-editorial">
              <ShieldCheck size={20} />
              <span className="font-mono text-xs uppercase tracking-widest font-semibold">Administrator Desk</span>
            </div>
            <h1 className="mt-2 font-serif text-4xl font-black tracking-tight">
              Full System Control Panel
            </h1>
          </div>
          <p className="label-meta text-neutral-500">
            Admin Byline: <span className="font-bold text-ink">{user.username}</span>
          </p>
        </div>

        {/* Notifications */}
        {message && (
          <div className="mb-6 border border-emerald-600 bg-emerald-50 p-4 text-emerald-800 font-sans text-sm">
            ✅ {message}
          </div>
        )}
        {error && (
          <div className="mb-6 border border-rose-600 bg-rose-50 p-4 text-rose-800 font-sans text-sm">
            ❌ {error}
          </div>
        )}

        {/* Stats Grid */}
        <div className="mb-10 grid grid-cols-1 sm:grid-cols-4 border-l border-t border-ink">
          <div className="border-r border-b border-ink p-6 bg-paper">
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">Total Lots</p>
            <p className="font-serif text-4xl font-black mt-2">{auctions.length}</p>
          </div>
          <div className="border-r border-b border-ink p-6 bg-paper">
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">Live Bidding</p>
            <p className="font-serif text-4xl font-black mt-2 text-emerald-700">
              {auctions.filter((a) => !a.isFinished).length}
            </p>
          </div>
          <div className="border-r border-b border-ink p-6 bg-paper">
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">Closed</p>
            <p className="font-serif text-4xl font-black mt-2 text-neutral-500">
              {auctions.filter((a) => a.isFinished).length}
            </p>
          </div>
          <div className="border-r border-b border-ink p-6 bg-paper">
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">Users</p>
            <p className="font-serif text-4xl font-black mt-2 text-ink">{users.length}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8 flex border-b border-ink">
          <button
            onClick={() => setActiveTab('auctions')}
            className={`px-6 py-3 font-mono text-xs uppercase tracking-widest font-semibold border-t border-l border-r border-ink ${
              activeTab === 'auctions' ? 'bg-ink text-paper' : 'bg-paper text-ink hover:bg-neutral-100'
            }`}
          >
            🔨 Auction Lots ({auctions.length})
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-6 py-3 font-mono text-xs uppercase tracking-widest font-semibold border-t border-l border-r border-ink ${
              activeTab === 'users' ? 'bg-ink text-paper' : 'bg-paper text-ink hover:bg-neutral-100'
            }`}
          >
            👥 Users ({users.length})
          </button>
        </div>

        {/* Tab 1: Auctions */}
        {activeTab === 'auctions' && (
          <div className="border border-ink overflow-x-auto bg-paper">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-ink bg-neutral-100 font-mono text-xs uppercase tracking-widest">
                  <th className="p-4">Lot Title</th>
                  <th className="p-4">Current Price</th>
                  <th className="p-4">Seller</th>
                  <th className="p-4">End Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Admin Controls</th>
                </tr>
              </thead>
              <tbody>
                {auctions.map((item) => (
                  <tr key={item._id} className="border-b border-ink/20 hover:bg-neutral-50 transition-colors">
                    <td className="p-4 font-serif font-bold">
                      <Link to={`/auctions/${item._id}`} className="hover:underline">
                        {item.title}
                      </Link>
                    </td>
                    <td className="p-4 font-mono font-bold">₹{item.currentBid?.toLocaleString()}</td>
                    <td className="p-4 font-sans text-xs text-neutral-600">
                      {item.seller?.username || 'System'}
                    </td>
                    <td className="p-4 font-mono text-xs text-neutral-600">
                      {new Date(item.endTime).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </td>
                    <td className="p-4">
                      {item.isFinished ? (
                        <span className="font-mono text-xs bg-neutral-200 px-2 py-1 uppercase text-neutral-700">
                          Closed
                        </span>
                      ) : (
                        <span className="font-mono text-xs bg-emerald-100 px-2 py-1 uppercase text-emerald-800 font-semibold">
                          Live
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => setEditingAuction(item)}
                        className="inline-flex items-center gap-1 bg-blue-100 text-blue-900 border border-blue-800 px-3 py-1 text-xs font-mono uppercase font-semibold hover:bg-blue-200 transition-colors"
                      >
                        <Pencil size={14} /> Edit
                      </button>
                      {!item.isFinished && (
                        <button
                          onClick={() => handleEndAuction(item._id, item.title)}
                          className="inline-flex items-center gap-1 bg-amber-100 text-amber-900 border border-amber-800 px-3 py-1 text-xs font-mono uppercase font-semibold hover:bg-amber-200 transition-colors"
                        >
                          <StopCircle size={14} /> End
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteAuction(item._id, item.title)}
                        className="inline-flex items-center gap-1 bg-rose-100 text-rose-900 border border-rose-800 px-3 py-1 text-xs font-mono uppercase font-semibold hover:bg-rose-200 transition-colors"
                      >
                        <Trash2 size={14} /> Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 2: Users */}
        {activeTab === 'users' && (
          <div className="border border-ink overflow-x-auto bg-paper">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-ink bg-neutral-100 font-mono text-xs uppercase tracking-widest">
                  <th className="p-4">Username</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Role</th>
                  <th className="p-4 text-right">User Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id} className="border-b border-ink/20 hover:bg-neutral-50 transition-colors">
                    <td className="p-4 font-mono font-bold">{u.username}</td>
                    <td className="p-4 font-sans text-xs text-neutral-600">{u.email}</td>
                    <td className="p-4">
                      {u.isAdmin ? (
                        <span className="font-mono text-xs bg-purple-100 text-purple-900 border border-purple-800 px-2 py-1 uppercase font-bold">
                          🛡️ Admin
                        </span>
                      ) : (
                        <span className="font-mono text-xs bg-neutral-200 text-neutral-800 px-2 py-1 uppercase">
                          Standard
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-right space-x-2">
                      {u._id !== user._id && (
                        <>
                          <button
                            onClick={() => handleToggleAdminRole(u._id, u.username)}
                            className="inline-flex items-center gap-1 bg-blue-100 text-blue-900 border border-blue-800 px-3 py-1 text-xs font-mono uppercase font-semibold hover:bg-blue-200 transition-colors"
                          >
                            {u.isAdmin ? <UserX size={14} /> : <UserCheck size={14} />}
                            {u.isAdmin ? 'Demote' : 'Promote'}
                          </button>
                          <button
                            onClick={() => handleDeleteUser(u._id, u.username)}
                            className="inline-flex items-center gap-1 bg-rose-100 text-rose-900 border border-rose-800 px-3 py-1 text-xs font-mono uppercase font-semibold hover:bg-rose-200 transition-colors"
                          >
                            <Trash2 size={14} /> Delete
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Edit Modal */}
        {editingAuction && (
          <EditAuctionModal
            auction={editingAuction}
            onClose={() => setEditingAuction(null)}
            onSave={handleSaveEdit}
          />
        )}
      </div>
    </div>
  );
};

export default AdminPage;
