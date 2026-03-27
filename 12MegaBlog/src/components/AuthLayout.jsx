import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { useEffect } from "react"

export default function AuthLayout({ children, authentication = true }) {
  const navigate = useNavigate()
  const authStatus = useSelector(
    state => state.auth?.status ?? null
  )

  useEffect(() => {
    if (authStatus === null) return

    if (authentication && authStatus === false) {
      navigate("/login")
    }

    if (!authentication && authStatus === true) {
      navigate("/")
    }
  }, [authStatus, authentication, navigate])

  if (authStatus === null) {
    return <div>Loading...</div>
  }

  return <>{children}</>
}
