import LoginForm from "../components/LoginForm";
import background from "../assets/background.png";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {

  const navigate = useNavigate();

  /*
    ADMIN
    Email    : nurazeza618@gmail.com
    Password : 123

    CASHIER
    Email    : cashier@gmail.com
    Password : 123
  */

  // HANDLE LOGIN
  const handleLogin = (email, password) => {

    // LOGIN ADMIN
    if (
      email.trim().toLowerCase() === "nurazeza618@gmail.com" &&
      password.trim() === "123"
    ) {

      localStorage.setItem("role", "admin");

      navigate("/dashboard");
    }

    // LOGIN CASHIER
    else if (
      email.trim().toLowerCase() === "cashier@gmail.com" &&
      password.trim() === "123"
    ) {

      localStorage.setItem("role", "cashier");

      navigate("/cashier");
    }

    // LOGIN GAGAL
    else {

      alert("Email atau Password salah!");

    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        backgroundImage: `url(${background})`,
        backgroundSize: "cover",
        backgroundPosition: "center top",
        backgroundRepeat: "no-repeat",
        backgroundColor: "#ffffff",
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        paddingLeft: "120px",
      }}
    >

      {/* LOGIN FORM */}
      <LoginForm onLogin={handleLogin} />

    </div>
  );
};

export default LoginPage;