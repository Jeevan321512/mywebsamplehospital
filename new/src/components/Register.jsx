import { useState } from "react"

function Register({ setShowRegister }) {
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [error, setError] = useState("")

  const handleRegister = () => {
    setError("")

    // 1️⃣ Full Name Validation
    if (fullName.trim().length < 3) {
      setError("Full Name must be at least 3 characters")
      return
    }

    // 2️⃣ Gmail Validation
    if (!email.endsWith("@gmail.com")) {
      setError("Only @gmail.com email addresses are allowed")
      return
    }

    // 3️⃣ Strong Password Validation
    const hasUppercase = /[A-Z]/.test(password)
    const hasNumber = /[0-9]/.test(password)
    const hasSpecial = /[@$!%*?&]/.test(password)

    if (password.length < 8) {
      setError("Password must be at least 8 characters")
      return
    }

    if (!hasUppercase) {
      setError("Password must contain at least one uppercase letter")
      return
    }

    if (!hasNumber) {
      setError("Password must contain at least one number")
      return
    }

    if (!hasSpecial) {
      setError("Password must contain at least one special character (@$!%*?&)")
      return
    }

    // 4️⃣ Confirm Password
    if (password !== confirmPassword) {
      setError("Passwords do not match")
      return
    }

    // 5️⃣ Save User
    localStorage.setItem(
      "hospitalUser",
      JSON.stringify({ fullName, email, password })
    )

    alert("Registration successful! Please login.")
    setShowRegister(false)
  }

  return (
    <section className="auth">
      <h2>Register</h2>

      {error && <p style={{ color: "red", fontSize: "14px" }}>{error}</p>}

      <input
        type="text"
        placeholder="Full Name"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email (only @gmail.com)"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <input
        type="password"
        placeholder="Confirm Password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
      />

      <button onClick={handleRegister}>Register</button>
    </section>
  )
}

export default Register
