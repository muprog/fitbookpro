// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { supabase } from '../utils/supabaseClient';
// import { Menu, X } from 'lucide-react'; // Install lucide-react or use any icons

// const DashboardNavbar = ({ user }) => {
//   const navigate = useNavigate();
//   const [menuOpen, setMenuOpen] = useState(false);

//   const handleLogout = async () => {
//     await supabase.auth.signOut();
//     navigate('/auth');
//   };

//   return (
//     <nav className="bg-white shadow-md sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
//         <Link to="/" className="text-2xl font-bold text-indigo-600">
//           FitBookPro<span className="text-black">.ai</span>
//         </Link>

//         {/* Hamburger button (visible on small screens) */}
//         <button
//           className="sm:hidden text-gray-700"
//           onClick={() => setMenuOpen(!menuOpen)}
//         >
//           {menuOpen ? <X size={24} /> : <Menu size={24} />}
//         </button>

//         {/* Desktop Menu */}
//         <div className="hidden sm:flex items-center space-x-6 text-gray-700 font-medium">
//           <Link to="/dashboard" className="hover:text-indigo-600 transition">My Books</Link>
//           <Link to="/create" className="hover:text-indigo-600 transition">Create</Link>
//           <span className="text-gray-600 hidden md:inline">Hi, {user?.email}</span>
//           <button
//             onClick={handleLogout}
//             className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
//           >
//             Logout
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu (visible only when open) */}
//       {menuOpen && (
//         <div className="sm:hidden px-4 pb-4 space-y-3 text-gray-700 font-medium">
//           <Link to="/dashboard" className="block hover:text-indigo-600" onClick={() => setMenuOpen(false)}>My Books</Link>
//           <Link to="/create" className="block hover:text-indigo-600" onClick={() => setMenuOpen(false)}>Create</Link>
//           <span className="block text-gray-600">Hi, {user?.email}</span>
//           <button
//             onClick={() => {
//               setMenuOpen(false);
//               handleLogout();
//             }}
//             className="w-full bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600 transition"
//           >
//             Logout
//           </button>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default DashboardNavbar;

import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const DashboardNavbar = ({ user, onLogout }) => {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className='bg-white shadow-md sticky top-0 z-50'>
      <div className='max-w-7xl mx-auto px-4 py-3 flex justify-between items-center'>
        <Link to='/' className='text-2xl font-bold text-indigo-600'>
          FitBookPro<span className='text-black'>.ai</span>
        </Link>

        <button
          className='sm:hidden text-gray-700'
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className='hidden sm:flex items-center space-x-6 text-gray-700 font-medium'>
          <Link to='/dashboard' className='hover:text-indigo-600 transition'>
            My Books
          </Link>
          <Link to='/create' className='hover:text-indigo-600 transition'>
            Create
          </Link>
          <span className='text-gray-600 hidden md:inline'>
            Hi, {user?.email}
          </span>
          <button
            onClick={onLogout}
            className='bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition'
          >
            Logout
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className='sm:hidden px-4 pb-4 space-y-3 text-gray-700 font-medium'>
          <Link
            to='/dashboard'
            className='block hover:text-indigo-600'
            onClick={() => setMenuOpen(false)}
          >
            My Books
          </Link>
          <Link
            to='/create'
            className='block hover:text-indigo-600'
            onClick={() => setMenuOpen(false)}
          >
            Create
          </Link>
          <span className='block text-gray-600'>Hi, {user?.email}</span>
          <button
            onClick={() => {
              setMenuOpen(false)
              onLogout()
            }}
            className='w-full bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600 transition'
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  )
}

export default DashboardNavbar
