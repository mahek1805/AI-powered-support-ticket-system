
import { useEffect, useState } from "react";

type Post = {
  id: number;
  title: string;
  body: string;
  userId: number;
};

type User = {
  id: number;
  name: string;
  email: string;
};

function App() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const [author, setAuthor] = useState<User | null>(null);
  const [authorLoading, setAuthorLoading] = useState(false);
  const [authorError, setAuthorError] = useState(false);

  // Fetch all posts
  useEffect(() => {
    async function fetchPosts() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch posts");
        }

        const data: Post[] = await response.json();
        setPosts(data);
      } catch {
        setError("Unable to load posts. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  // Filter posts by title
  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  // Find selected post
  const selected = posts.find((post) => post.id === selectedId);

  // Fetch selected post author
  useEffect(() => {
    if (!selected) {
      setAuthor(null);
      setAuthorError(false);
      return;
    }

    let ignore = false;

    async function fetchAuthor() {
      try {
        setAuthorLoading(true);
        setAuthorError(false);
        setAuthor(null);

        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users/${selected!.userId}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch author");
        }

        const data: User = await response.json();

        if (!ignore) {
          setAuthor(data);
        }
      } catch {
        if (!ignore) {
          setAuthorError(true);
        }
      } finally {
        if (!ignore) {
          setAuthorLoading(false);
        }
      }
    }

    fetchAuthor();

    return () => {
      ignore = true;
    };
  }, [selected?.userId, selectedId]);

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Posts Explorer
          </h1>
          <p className="mt-2 text-slate-600">
            Explore posts and read their details.
          </p>
        </header>

        {/* Main Layout */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

          {/* Left Side - Posts List */}
          <section className="rounded-xl bg-white p-5 shadow-md">

            <h2 className="mb-4 text-xl font-bold text-slate-800">
              All Posts ({filteredPosts.length})
            </h2>

            {/* Search Bar */}
            <input
              type="text"
              placeholder="Search posts by title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="mb-5 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />

            {/* Loading */}
            {loading && (
              <div className="py-10 text-center text-blue-600">
                <div className="mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />
                Loading posts...
              </div>
            )}

            {/* Error */}
            {error && (
              <p className="rounded-lg bg-red-50 p-4 text-center text-red-600">
                {error}
              </p>
            )}

            {/* Empty Search */}
            {!loading && !error && filteredPosts.length === 0 && (
              <p className="py-10 text-center text-slate-500">
                No posts found. Try another search.
              </p>
            )}

            {/* Posts */}
            {!loading && !error && (
              <div className="max-h-[600px] space-y-3 overflow-y-auto">
                {filteredPosts.map((post) => (
                  <button
                    key={post.id}
                    onClick={() => setSelectedId(post.id)}
                    className={`w-full rounded-lg border p-4 text-left transition ${
                      selectedId === post.id
                        ? "border-blue-500 bg-blue-50"
                        : "border-slate-200 bg-white hover:bg-slate-50"
                    }`}
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-semibold text-blue-600">
                        Post #{post.id}
                      </span>

                      {selectedId === post.id && (
                        <span className="text-xs font-bold text-blue-600">
                          SELECTED
                        </span>
                      )}
                    </div>

                    <h3 className="font-semibold capitalize text-slate-800">
                      {post.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm text-slate-500">
                      {post.body}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* Right Side - Post Details */}
          <section className="rounded-xl bg-white p-5 shadow-md">

            <h2 className="mb-5 text-xl font-bold text-slate-800">
              Post Details
            </h2>

            {!selected ? (
              <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
                <div className="mb-4 text-5xl">📄</div>
                <h3 className="text-lg font-semibold text-slate-700">
                  No Post Selected
                </h3>
                <p className="mt-2 text-slate-500">
                  Pick a post from the list to read its details.
                </p>
              </div>
            ) : (
              <div className="space-y-6">

                {/* Post ID */}
                <div>
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
                    Post #{selected.id}
                  </span>
                </div>

                {/* Title */}
                <div>
                  <h3 className="mb-2 text-sm font-semibold uppercase text-slate-500">
                    Title
                  </h3>
                  <h2 className="text-2xl font-bold capitalize text-slate-900">
                    {selected.title}
                  </h2>
                </div>

                {/* Body */}
                <div>
                  <h3 className="mb-2 text-sm font-semibold uppercase text-slate-500">
                    Description
                  </h3>
                  <p className="leading-7 text-slate-700">
                    {selected.body}
                  </p>
                </div>

                {/* Author */}
                <div className="rounded-lg bg-slate-50 p-5">
                  <h3 className="mb-3 font-bold text-slate-800">
                    Author Information
                  </h3>

                  {authorLoading && (
                    <p className="text-blue-600">
                      Loading author...
                    </p>
                  )}

                  {authorError && (
                    <p className="text-red-500">
                      Unable to load author information.
                    </p>
                  )}

                  {author && (
                    <div className="space-y-2">
                      <p className="text-slate-700">
                        <strong>Name:</strong> {author.name}
                      </p>
                      <p className="text-slate-700">
                        <strong>Email:</strong> {author.email}
                      </p>
                      <p className="text-slate-700">
                        <strong>User ID:</strong> {author.id}
                      </p>
                    </div>
                  )}
                </div>

              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

export default App;
