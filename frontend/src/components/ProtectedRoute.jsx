import { Navigate } from "react-router-dom";

function ProtectedRoute({
  children,
  allowedRole,
}) {

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  // NOT LOGGED IN
  if (!user) {

    return <Navigate to="/" />;

  }

  // ROLE CHECK
  if (
    user.role.toLowerCase() !==
    allowedRole.toLowerCase()
  ) {

    return <Navigate to="/" />;

  }

  return children;

}

export default ProtectedRoute;