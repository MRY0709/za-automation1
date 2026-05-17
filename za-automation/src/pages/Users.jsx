import { useEffect, useState } from "react";

import { fetchUsers } from "../services/api";

import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import UserCard from "../components/UserCard";

function Users() {
  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    async function getUsers() {
      try {
        const data = await fetchUsers();

        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    getUsers();
  }, []);

  if (loading) return <Loader />;

  if (error) return <ErrorMessage message={error} />;

  return (
    <section className="users-page">
      <h1 className="section-title">Our Users</h1>

      <div className="users-grid">
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </section>
  );
}

export default Users;
