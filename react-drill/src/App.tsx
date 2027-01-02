
import { useEffect, useState } from "react";

type User = {
  id: number;
  name: string;
  email: string;
  company: {
    catchPhrase: string;
  };
};

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-100 p-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Users
        </h1>
        <p className="mt-6 text-slate-600">
          Loading users...
        </p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-slate-100 p-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Users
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
      </div>
    </main>
  );
}

export default App;
