import { Navigate, useLocation } from "react-router"
import useAuth from "../hooks/useAuth"
import LoadingSpinner from "../shard/LoadingSpinner"
const PrivateRoute = ({children}) => {
  const location = useLocation()
  const {user, loading} = useAuth()
  if(loading) return <LoadingSpinner />
  if(user) return children
  return <Navigate state={location.pathname} to="/auth/login" />
}

export default PrivateRoute