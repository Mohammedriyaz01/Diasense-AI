import { useState } from "react";
import api from "../services/api";

interface LoginResponse {
  token: string;
  id: number;
  name: string;
  role: string;
  message: string;
}

const Login = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleLogin = async (): Promise<void> => {
    try {
      setLoading(true);

      const response = await api.post<LoginResponse>(
        "/api/auth/login",
        {
          email,
          password,
        }
      );

      console.log("Login Response:", response.data);

      if (response.data.token) {
        localStorage.setItem(
          "token",
          response.data.token
        );

        localStorage.setItem(
          "user_id",
          response.data.id.toString()
        );

        localStorage.setItem(
          "name",
          response.data.name
        );

        localStorage.setItem(
          "role",
          response.data.role
        );

        console.log(
          "Stored User ID:",
          localStorage.getItem("user_id")
        );

        alert("Login Successful");

        window.location.href = "/";
      } else {
        alert(
          response.data.message ||
          "Login Failed"
        );
      }
    } catch (error: any) {
      console.error(
        "Login Error:",
        error.response?.data || error
      );

      alert(
        error.response?.data?.message ||
        "Login Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="w-full max-w-md bg-white p-10 rounded-3xl shadow-2xl">
        
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-blue-600">
            DiaSense AI
          </h1>

          <p className="mt-2 text-slate-500">
            Login to continue
          </p>
        </div>

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          className="w-full p-4 mb-4 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="w-full p-4 mb-6 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full p-4 text-white font-semibold bg-blue-600 hover:bg-blue-700 rounded-xl transition-all"
        >
          {loading
            ? "Logging In..."
            : "Login"}
        </button>

      </div>
    </div>
  );
};

export default Login;