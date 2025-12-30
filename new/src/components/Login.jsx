import { useState } from "react"

function Login({ setIsLoggedIn, setShowRegister }) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = () => {
    const storedUser = JSON.parse(
      localStorage.getItem("hospitalUser")
    )

    if (!storedUser) {
      alert("No user found. Please register.")
      return
    }

    if (
      email === storedUser.email &&
      password === storedUser.password
    ) {
      localStorage.setItem("loggedIn", "true")
      setIsLoggedIn(true)
    } else {
      alert("Invalid email or password")
    }
  }

  return (
    <section className="auth">
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>

      <p>
        New user?{" "}
        <span
          style={{ color: "#0a6ebd", cursor: "pointer" }}
          onClick={() => setShowRegister(true)}
        >
          Register here
        </span>
      </p>
    </section>
  )
}

export default Login