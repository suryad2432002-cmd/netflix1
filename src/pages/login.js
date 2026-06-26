import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!formData.email || !formData.password) {
      setError("All fields are required");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/login",
        formData
      );

      if (response.data.success) {
        navigate("/dashboard");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Login Failed"
      );
    }
  };

  return (
    <div
      className="h-screen bg-cover bg-center flex justify-center items-center"
      style={{
        backgroundImage:
          "url('https://assets.nflxext.com/ffe/siteui/vlv3/9e7d9c0b-2a70-4d59-a7e6-cf1c7d4f88b2/4d87cf4e-90c6-4c3f-bb79-97f8d5eebeb2/IN-en-20240115-popsignuptwoweeks-perspective_alpha_website_large.jpg')"
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>

      <form
        onSubmit={handleSubmit} method="post"
        className="relative z-10 bg-black/75 p-10 rounded-md w-[400px]"
      >
        <h1 className="text-white text-4xl font-bold mb-8">
          Sign In
        </h1>

        {error && (
          <div className="bg-red-600 text-white p-3 rounded mb-4">
            {error}
          </div>
        )}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full p-4 mb-4 bg-gray-700 text-white rounded outline-none"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full p-4 mb-6 bg-gray-700 text-white rounded outline-none"
        />

        <button
          type="submit"
          className="w-full bg-red-600 hover:bg-red-700 text-white p-3 rounded font-semibold"
        >
          Sign In
        </button>

        <p className="text-gray-400 mt-6">
          Demo Credentials:
        </p>

        <p className="text-white text-sm mt-2">
          Email: admin@netflix.com
        </p>

        <p className="text-white text-sm">
          Password: 123456
        </p>
      </form>
    </div>
  );
}

export default Login;