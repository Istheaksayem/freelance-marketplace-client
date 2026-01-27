import { use } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router";
import { AuthContext } from "../Context/AuthContext";

const DashboardLayout = () => {
  const { logout } = use(AuthContext)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
      .then(() => {
        navigate("/login");
      })
      .catch(error => {
        console.error(error);
      });
  };
  return (
    <div className="drawer lg:drawer-open min-h-screen">
      <input id="dashboard-drawer" type="checkbox" className="drawer-toggle" />

      {/* MAIN CONTENT */}
      <div className="drawer-content flex flex-col">
        {/* Top Navbar */}
        <div className="navbar bg-base-300">
          <div className="flex-none lg:hidden">
            <label htmlFor="dashboard-drawer" className="btn btn-square btn-ghost">
              ☰
            </label>
          </div>
          <div className="flex-1 text-xl font-bold">Dashboard</div>

          <div className="dropdown dropdown-end">
            <div tabIndex={0} className="btn btn-ghost avatar">
              <img
                className="w-10 rounded-full"
                src="https://i.ibb.co/2kRkR5q/user.png"
              />
            </div>
            <ul
              tabIndex={0}
              className="menu dropdown-content bg-base-100 p-2 shadow rounded-box w-40"
            >
              <li><Link to="/dashboard/profile">Profile</Link></li>
              <li className="text-red-500"><button onClick={handleLogout}>Logout</button></li>
            </ul>
          </div>
        </div>

        {/* Pages */}
        <div className="p-4 flex-1 bg-base-100">
          <Outlet />
        </div>
      </div>

      {/* SIDEBAR */}
      <div className="drawer-side">
        <label htmlFor="dashboard-drawer" className="drawer-overlay"></label>

        <aside className="w-64 bg-base-200 p-4">
          <h2 className="text-lg font-bold mb-4">Menu</h2>

          <ul className="menu space-y-1">
            <li><NavLink to="/dashboard" end>Dashboard Home</NavLink></li>
            <li><NavLink to="/dashboard/addJob">Add Job</NavLink></li>
            <li><NavLink to="/dashboard/myTasks">My Tasks</NavLink></li>
            <li><NavLink to="/dashboard/myAddedJob">My Added Jobs</NavLink></li>
          </ul>

          <Link to="/" className="btn btn-outline btn-sm w-full mt-6">
            ⬅ Back to Home
          </Link>
        </aside>
      </div>
    </div>
  );
};

export default DashboardLayout;
