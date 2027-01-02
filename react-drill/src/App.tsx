
import { useEffect, useState } from "react";

// Lift state up when two or more sibling components
// need to use and display the same data.

type User = {
  id: number;
  name: string;
  email: string;
  company: {
    catchPhrase: string;
  };
};

// SearchBar Component
function SearchBar({
  value,
  onChange,
}: {
  value: string;
  onChange: (newValue: string) => void;
}) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search by name or email"
      className="w-full rounded-lg bg-slate-800 px-4 py-3 text-white outline-none focus:ring-2 focus:ring-indigo-500"
    />
  );
}

// UserList Component
function UserList({
  users,
  loading,
  error,
  search,
  totalUsers,
}: {
  users: User[];
  loading: boolean;
  error: string | null;
  search: string;
  totalUsers: number;
}) {
  if (loading) {
    return (
      <div className="py-10 text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-300 border-t-indigo-500" />
        <p className="mt-4 text-slate-500">Loading users...</p>
      </div>
    );
  }

  if (error) {
    return (
      <p className="py-8 text-center text-red-500">
        Error: {error}
      </p>
    );
  }

  if (users.length === 0) {
    return (
      <p className="py-8 text-center text-slate-500">
        {totalUsers === 0
          ? "No users found on the server."
          : "No users match your search. Try another name."}
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {users.map((user) => (
        <div
          key={user.id}
          className="rounded-xl border bg-white p-6 shadow-sm"
        >
          <h2 className="mb-2 text-xl font-bold text-slate-800">
            {user.name}
          </h2>

          <p className="mb-3 text-slate-600">
            {user.email}
          </p>

          <p className="text-sm text-slate-500">
            {user.company.catchPhrase}
          </p>
        </div>
      ))}
    </div>
  );
}

// Parent Component
function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadUsers() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error(`Server said ${response.status}`);
        }

        const data = (await response.json()) as User[];
        setUsers(data.slice(0, 8));
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Could not load users"
        );
      } finally {
        setLoading(false);
      }
    }

    loadUsers();
  }, []);

  // Filter users in the parent component
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <div className="mx-auto max-w-5xl">

        <h1 className="mb-2 text-3xl font-bold text-slate-800">
          Users List
        </h1>

        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex-1">
            <SearchBar
              value={search}
              onChange={setSearch}
            />
          </div>

          <p className="text-sm text-slate-600">
            Showing {filteredUsers.length} of {users.length} users
          </p>
        </div>

        <UserList
          users={filteredUsers}
          loading={loading}
          error={error}
          search={search}
          totalUsers={users.length}
        />

      </div>
    </main>
  );
}

export default App;
