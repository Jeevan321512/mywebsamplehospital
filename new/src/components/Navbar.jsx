function Navbar({ setIsLoggedIn }) {
    const logout = () => {
      localStorage.removeItem("loggedIn")
      setIsLoggedIn(false)
    }
  
    return (
      <nav className="navbar">
        <h2>City Care Hospital 🏥</h2>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#doctors">Doctors</a></li>
          <li><a href="#contact">Contact</a></li>
          <li className="auth-btn" onClick={logout}>Logout</li>
        </ul>
      </nav>
    )
    
  }
  
  export default Navbar