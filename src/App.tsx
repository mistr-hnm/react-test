import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import UserForm from "./User/UserForm";
import UserList from "./User/UserList";
import { Button } from "./components/ui/button";
import './App.css'
import { ThemeProvider } from "./components/ui/theme-provider";

function App() { 
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-background">
          {/* Navigation Bar */}
          <nav className="border-b p-4 flex justify-between items-center max-w-5xl mx-auto">
            <h1 className="text-xl font-bold">User Manager</h1>
            <div className="space-x-4">
              <Button variant="ghost" asChild>
                <Link to="/">View Users</Link>
              </Button>
              <Button asChild>
                <Link to="/create">Add User</Link>
              </Button>
            </div>
          </nav>

          {/* Page Content */}
          <main className="max-w-5xl mx-auto p-6">
            <Routes>
              <Route path="/" element={<UserList />} />
              <Route path="/create" element={<UserForm />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App
