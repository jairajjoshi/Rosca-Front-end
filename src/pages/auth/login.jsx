import { supabase } from "../../services/supabase";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import "../../App.css";

export default function Login() {
  const navigate = useNavigate();

  const loginWithGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin + "/dashboard",
      },
    });
  };

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate("/dashboard");
    });
  }, [navigate]);

  return (
    <div className="login-wrapper">
      <div className="login-card">
        {/* LEFT / MAIN CONTENT */}
        <div className="login-content">
          <h1 className="login-title">
            Welcome <span className="wave">👋</span>
          </h1>

          <p className="login-subtitle">
            Sign in to continue to <b>ROSCA</b>
          </p>

          <button className="google-login-btn" onClick={loginWithGoogle}>
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
            />
            Continue with Google
          </button>

          <p className="login-footer">
            Secure authentication powered by Google
          </p>
        </div>

        {/* RIGHT ILLUSTRATION (DESKTOP ONLY) */}
        <div className="login-illustration" />
      </div>
    </div>
  );
}
