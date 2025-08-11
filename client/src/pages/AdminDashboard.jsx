import React, { useEffect, useState, useContext } from "react";
import axios from "../api";
import { AuthContext } from "../contexts/AuthContext";

export default function AdminDashboard() {
  const { user } = useContext(AuthContext);

  const [totals, setTotals] = useState({ users: 0, stores: 0, ratings: 0 });
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [newUser, setNewUser] = useState({ name: "", email: "", password: "", role: "user" });
  const [newStore, setNewStore] = useState({ name: "", address: "", owner_id: "" });
  const [owners, setOwners] = useState([]);
  const [searchUser, setSearchUser] = useState("");
  const [searchStore, setSearchStore] = useState("");

  useEffect(() => {
    fetchDashboard();
    fetchUsers();
    fetchStores();
    fetchOwners();
  }, []);

  const fetchDashboard = async () => {
    const { data } = await axios.get("/admin/dashboard");
    setTotals(data);
  };

  const fetchUsers = async () => {
    const { data } = await axios.get("/admin/users");
    setUsers(data);
  };

  const fetchStores = async () => {
    const { data } = await axios.get("/admin/stores");
    setStores(data);
  };

  const fetchOwners = async () => {
    const { data } = await axios.get("/admin/users?role=owner");
    setOwners(data);
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    await axios.post("/admin/users", newUser);
    setNewUser({ name: "", email: "", password: "", role: "user" });
    fetchUsers();
    fetchDashboard();
    fetchOwners();
  };

  const handleAddStore = async (e) => {
    e.preventDefault();
    await axios.post("/admin/stores", newStore);
    setNewStore({ name: "", address: "", owner_id: "" });
    fetchStores();
    fetchDashboard();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Admin Dashboard</h1>
      <h3>Welcome, {user?.name}</h3>

      {/* Totals */}
      <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
        <div>Users: {totals.users}</div>
        <div>Stores: {totals.stores}</div>
        <div>Ratings: {totals.ratings}</div>
      </div>

      {/* Add User */}
      <h2>Add User</h2>
      <form onSubmit={handleAddUser} style={{ marginBottom: "20px" }}>
        <input placeholder="Name" value={newUser.name} onChange={e => setNewUser({ ...newUser, name: e.target.value })} required />
        <input placeholder="Email" value={newUser.email} onChange={e => setNewUser({ ...newUser, email: e.target.value })} required />
        <input type="password" placeholder="Password" value={newUser.password} onChange={e => setNewUser({ ...newUser, password: e.target.value })} required />
        <select value={newUser.role} onChange={e => setNewUser({ ...newUser, role: e.target.value })}>
          <option value="user">User</option>
          <option value="owner">Owner</option>
          <option value="admin">Admin</option>
        </select>
        <button type="submit">Add</button>
      </form>

      {/* Add Store */}
      <h2>Add Store</h2>
      <form onSubmit={handleAddStore} style={{ marginBottom: "20px" }}>
        <input placeholder="Store Name" value={newStore.name} onChange={e => setNewStore({ ...newStore, name: e.target.value })} required />
        <input placeholder="Address" value={newStore.address} onChange={e => setNewStore({ ...newStore, address: e.target.value })} required />
        <select value={newStore.owner_id} onChange={e => setNewStore({ ...newStore, owner_id: e.target.value })}>
          <option value="">Select Owner</option>
          {owners.map(o => (
            <option key={o.id} value={o.id}>{o.name}</option>
          ))}
        </select>
        <button type="submit">Add</button>
      </form>

      {/* Search Users */}
      <h2>Users</h2>
      <input placeholder="Search users" value={searchUser} onChange={e => setSearchUser(e.target.value)} />
      <ul>
        {users
          .filter(u => u.name.toLowerCase().includes(searchUser.toLowerCase()))
          .map(u => (
            <li key={u.id}>{u.name} ({u.role})</li>
          ))}
      </ul>

      {/* Search Stores */}
      <h2>Stores</h2>
      <input placeholder="Search stores" value={searchStore} onChange={e => setSearchStore(e.target.value)} />
      <ul>
        {stores
          .filter(s => s.name.toLowerCase().includes(searchStore.toLowerCase()))
          .map(s => (
            <li key={s.id}>{s.name} - Owner ID: {s.owner_id || "None"}</li>
          ))}
      </ul>
    </div>
  );
}
