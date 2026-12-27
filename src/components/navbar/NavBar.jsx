import './NavBar.css'
import { Link } from 'react-router-dom'

function NavBar() {
  return (
    <>
    <div className='wpr-main'>
      <div className='nav-wpr'>
        <div className="logo">
          <a>
            <i className='fa-solid fa-shield-virus'></i>
            <span>AntiPhishPro</span>
          </a>
        </div>
        <div className='list'>
          <ul>
            <li>
              <a href='#Home'>Home</a>
              <a href='#Solution'>Solutions</a>
              <a href='#Reports'>Reports</a>
              <a href='#blog'>Blog</a>
            </li>
          </ul>
        </div>
        <div className='login-wpr'>
          <Link to='/signup'>Sign Up</Link>
          <Link to='/login'>Login</Link>
        </div>
      </div>
    </div>
    </>
  )
}

export default NavBar
