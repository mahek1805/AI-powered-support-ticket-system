
import { useEffect, useState } from "react";

type User = {
  id: number;
  name: string;
  email: string;
  company: {
    catchPhrase: string;
  };
};

// Spinner Component
function Spinner() {
  return (
    <div
      className="mx-auto mt-16 h-10 w-10 animate-spin rounded-full border-4 border-slate-300 border-t-indigo-500"
      role="status"
      aria-label="Loading users"
    />
  );
}

// User Card Component
function UserCard({ user }: { user: User }) {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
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
  );
}

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  // Fetch users from API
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

  // Live search filter
  const q = search.trim().toLowerCase();

  const filtered = users.filter(
    (user) =>
      user.name.toLowerCase().includes(q) ||
      user.email.toLowerCase().includes(q)
  );

  // Loading state
  if (loading) {
    return (
      <main className="min-h-screen bg-slate-100 p-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Users List
        </h1>
        <Spinner />
      </main>
    );
  }

  // Error state
  if (error) {
    return (
      <main className="min-h-screen bg-slate-100 p-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Users List
        </h1>
        <p className="mt-6 text-red-600">
          Error: {error}
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <div className="mx-auto max-w-5xl">

        <h1 className="mb-2 text-3xl font-bold text-slate-800">
          Users List
        </h1>

        <p className="mb-6 text-slate-600">
          {users.length} users loaded
        </p>

        {/* Search Box */}
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or email..."
          aria-label="Search users by name or email"
          className="mb-4 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
        />

        {/* Result Count */}
        <p className="mb-6 text-sm text-slate-600">
          Showing {filtered.length} of {users.length} users
        </p>

        {/* Empty States */}
        {filtered.length === 0 && (
          <p className="p-8 text-center text-slate-500">
            {users.length === 0
              ? "No users found on the server."
              : "No users match your search - try another name."}
          </p>
        )}

        {/* Users List */}
        {filtered.length > 0 && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {filtered.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        )}

      </div>
    </main>
  );
}

export default App;
