import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

interface RegisterResponse {
  message: string;
}

const Register = () => {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [role, setRole] = useState<string>("Patient");

  const [loading, setLoading] = useState<boolean>(false);

  const handleRegister = async (): Promise<void> => {
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      const response =
        await api.post<RegisterResponse>(
          "/api/auth/register",
          {
            name,
            email,
            password,
            role,
          }
        );

      alert(response.data.message);

      if (
        response.data.message ===
        "User Registered Successfully"
      ) {
        window.location.href = "/login";
      }
    } catch (error: any) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Registration Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="
        min-h-screen
        flex
        items-center
        justify-center
        bg-gradient-to-br
        from-blue-50
        via-white
        to-cyan-50
        px-4
      "
    >
      <div
        className="
          w-full
          max-w-md
          bg-white
          p-10
          rounded-3xl
          shadow-2xl
        "
      >
        <div className="text-center mb-8">
          <h1
            className="
              text-4xl
              font-bold
              bg-gradient-to-r
              from-blue-600
              to-cyan-500
              bg-clip-text
              text-transparent
            "
          >
            DiaSense AI
          </h1>

          <p className="mt-2 text-slate-500">
            Create your account
          </p>
        </div>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          className="
            w-full
            p-4
            mb-4
            border
            border-slate-300
            rounded-xl
            focus:outline-none
            focus:ring-2
            focus:ring-blue-500
          "
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          className="
            w-full
            p-4
            mb-4
            border
            border-slate-300
            rounded-xl
            focus:outline-none
            focus:ring-2
            focus:ring-blue-500
          "
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="
            w-full
            p-4
            mb-4
            border
            border-slate-300
            rounded-xl
            focus:outline-none
            focus:ring-2
            focus:ring-blue-500
          "
        />

        <select
          value={role}
          onChange={(e) =>
            setRole(e.target.value)
          }
          className="
            w-full
            p-4
            mb-6
            border
            border-slate-300
            rounded-xl
            focus:outline-none
            focus:ring-2
            focus:ring-blue-500
          "
        >
          <option value="Patient">
            Patient
          </option>

          <option value="Doctor">
            Doctor
          </option>
        </select>

        <button
          onClick={handleRegister}
          disabled={loading}
          className="
            w-full
            p-4
            text-white
            font-semibold
            bg-green-600
            hover:bg-green-700
            rounded-xl
            transition-all
            disabled:opacity-50
          "
        >
          {loading
            ? "Registering..."
            : "Register"}
        </button>

        <p className="text-center mt-6 text-slate-500">
          Already have an account?{" "}
          <Link
            to="/login"
            className="
              text-blue-600
              font-semibold
              hover:underline
            "
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;