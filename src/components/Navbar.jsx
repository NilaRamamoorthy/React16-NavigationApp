import { NavLink } from 'react-router-dom'

export default function Navbar() {
  const linkClass =
    'text-white px-3 py-2 rounded hover:bg-orange-500 transition-all'

  const activeClass = 'bg-orange-600 font-semibold'

  return (
    <nav className="bg-orange-400 p-4">
      <ul className="flex space-x-4">
        <li>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ''}`
            }
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/services"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ''}`
            }
          >
            Services
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ''}`
            }
          >
            Contact
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}
