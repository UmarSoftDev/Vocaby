import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import { setCredentials } from "../features/auth/authSlice";

function AuthCallback() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const token = searchParams.get("token");
    const userParam = searchParams.get("user");

    if (!token) {
      // nevigate to sign in page
      navigate("/");
      return;
    }

    let user = null;
    try {
      if (userParam) user = JSON.parse(userParam);
    } catch (error) {
      console.warn("parsing error: ", error);
    }

    // storing token and user in local storage
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    // update redux state
    dispatch(setCredentials({ token, user }));

    // navigate
    navigate("/dashboard");
  }, [navigate, dispatch, searchParams]);

  return <p>Signing in you...</p>;
}

export default AuthCallback;
