
import { NavLink, Routes, Route } from 'react-router';

function Home() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">Welcome Home</h1>
      <p className="mt-3">Welcome to my React application!</p>
    </div>
  );
}

function Users() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">Users Page</h1>
      <p className="mt-3">This is the users page.</p>
    </div>
  );
}

function About() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">About Page</h1>
      <p className="mt-3">I am learning React Router.</p>
    </div>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-slate-100">
      <nav className="flex gap-6 bg-blue-600 p-5 text-white">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/users">Users</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<Users />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
}

export default App;
