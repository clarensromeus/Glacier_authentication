import { useState } from "react"
import { AnimatePresence } from "framer-motion"
import Navbar from "./component/Navbar"
import Login from "./component/Login"
import Signup from "./component/Signup"

export default function App() {
  const [showLogin, setShowLogin] = useState(true)

  return (
    <>
      <Navbar />
      <AnimatePresence mode="wait">
        {showLogin ? (
          <Login key="login" onSwitchToSignup={() => setShowLogin(false)} />
        ) : (
          <Signup key="signup" onSwitchToLogin={() => setShowLogin(true)} />
        )}
      </AnimatePresence>
    </>
  )
}
