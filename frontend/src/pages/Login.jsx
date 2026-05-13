import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import {
  Shield,
  Mail,
  Lock,
  ArrowRight,
} from "lucide-react";

function Login() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "Citizen",
    remember: true,
  });

  // LOGIN
  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!form.email || !form.password) {

      alert("Please enter all details");
      return;

    }

    try {

      const response = await fetch(
        "http://localhost:5000/api/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email: form.email,
            password: form.password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {

        alert(data.message);
        return;

      }

      // SAVE TOKEN
      localStorage.setItem(
        "token",
        data.token
      );

      // SAVE USER
      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      // ROLE REDIRECT
      const role =
        data.user.role.toLowerCase();

      if (role === "citizen") {

        navigate("/citizen");

      }

      else if (role === "builder") {

        navigate("/builder");

      }

      else if (role === "government") {

        navigate("/government");

      }

    }

    catch (error) {

      console.log(error);

      alert("Login failed");

    }

  };

  return (

    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200">

      <div className="w-full max-w-md">

        {/* LOGO */}
        <Link
          to="/home"
          className="flex items-center justify-center gap-3 mb-8"
        >

          <div className="h-12 w-12 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg">

            <Shield className="h-6 w-6 text-white" />

          </div>

          <span className="font-black text-3xl bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            CivicAI
          </span>

        </Link>

        {/* CARD */}
        <div className="bg-white/70 backdrop-blur-xl rounded-[32px] p-8 shadow-2xl border border-white/40">

          <h1 className="text-3xl font-black text-slate-800">
            Welcome back
          </h1>

          <p className="text-slate-500 mt-2">
            Sign in to your CivicAI dashboard
          </p>

          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-5"
          >

            {/* EMAIL */}
            <Field
              icon={Mail}
              label="Email"
              type="email"
              value={form.email}
              onChange={(v) =>
                setForm({
                  ...form,
                  email: v,
                })
              }
              placeholder="you@example.com"
            />

            {/* PASSWORD */}
            <Field
              icon={Lock}
              label="Password"
              type="password"
              value={form.password}
              onChange={(v) =>
                setForm({
                  ...form,
                  password: v,
                })
              }
              placeholder="••••••••"
            />

            {/* ROLE */}
            <div>

              <label className="text-sm font-medium text-slate-700">
                Role
              </label>

              <select
                value={form.role}
                onChange={(e) =>
                  setForm({
                    ...form,
                    role: e.target.value,
                  })
                }
                className="mt-2 w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 focus:ring-2 focus:ring-blue-400 outline-none"
              >

                <option>
                  Citizen
                </option>

                <option>
                  Builder
                </option>

                <option>
                  Government
                </option>

              </select>

            </div>

            {/* REMEMBER */}
            <div className="flex items-center justify-between text-sm">

              <label className="flex items-center gap-2 cursor-pointer">

                <input
                  type="checkbox"
                  checked={form.remember}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      remember:
                        e.target.checked,
                    })
                  }
                  className="h-4 w-4 rounded accent-blue-600"
                />

                Remember me

              </label>

              <span className="text-blue-600 hover:underline cursor-pointer">
                Forgot password?
              </span>

            </div>

            {/* BUTTON */}
            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
            >

              Sign In

              <ArrowRight className="h-4 w-4" />

            </button>

          </form>

          {/* REGISTER */}
          <p className="text-sm text-center text-slate-500 mt-8">

            New to CivicAI?

            <Link
              to="/register"
              className="text-blue-600 font-semibold hover:underline ml-2"
            >
              Create account
            </Link>

          </p>

        </div>

      </div>

    </div>

  );

}

// FIELD COMPONENT
function Field({
  icon: Icon,
  label,
  ...props
}) {

  return (

    <div>

      <label className="text-sm font-medium text-slate-700">
        {label}
      </label>

      <div className="mt-2 flex items-center gap-3 px-4 py-3 rounded-2xl bg-white border border-slate-200 focus-within:ring-2 focus-within:ring-blue-400">

        <Icon
          className="text-slate-400"
          size={18}
        />

        <input
          {...props}
          onChange={(e) =>
            props.onChange(e.target.value)
          }
          className="bg-transparent outline-none flex-1"
        />

      </div>

    </div>

  );

}

export default Login;