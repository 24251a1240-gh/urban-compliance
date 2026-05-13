import { useState, useEffect } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  Building2,
  FileUp,
  MapPin,
  Send,
  ExternalLink,
  CheckCircle2,
  Clock,
  XCircle,
} from "lucide-react";

function Builder() {

  const user = JSON.parse(localStorage.getItem("user"));

  const [plans, setPlans] = useState([]);

  const [formData, setFormData] = useState({
    projectName: "",
    location: "",
    description: "",
    uploadedBy: user?.name || "",
  });

  const [file, setFile] = useState(null);

  // FETCH PLANS
  const fetchPlans = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/api/builder-plans"
      );

      const data = await response.json();

      // ONLY CURRENT USER PLANS
      const myPlans = data.filter(
        (plan) => plan.uploadedBy === user?.name
      );

      setPlans(myPlans);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchPlans();

  }, []);

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  // HANDLE FILE CHANGE
  const handleFileChange = (e) => {

    setFile(e.target.files[0]);

  };

  // SUBMIT PLAN
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const data = new FormData();

      data.append("projectName", formData.projectName);
      data.append("location", formData.location);
      data.append("description", formData.description);
      data.append("uploadedBy", formData.uploadedBy);
      data.append("file", file);

      const response = await fetch(
        "http://localhost:5000/api/builder-plans",
        {
          method: "POST",

          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },

          body: data,
        }
      );

      const result = await response.json();

      if (!response.ok) {

        alert(result.message);
        return;

      }

      alert("Plan uploaded successfully!");

      fetchPlans();

      setFormData({
        projectName: "",
        location: "",
        description: "",
        uploadedBy: user?.name || "",
      });

      setFile(null);

    } catch (error) {

      console.error(error);
      alert("Error uploading plan");

    }

  };

  // STATS
  const stats = {

    total: plans.length,

    pending: plans.filter(
      (p) => p.status === "Pending"
    ).length,

    approved: plans.filter(
      (p) => p.status === "Approved"
    ).length,

    rejected: plans.filter(
      (p) => p.status === "Rejected"
    ).length,

  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200">

      {/* SIDEBAR */}
      <Sidebar />

      <main className="ml-0">

        {/* NAVBAR */}
        <Navbar
          title="Builder Dashboard"
          subtitle="Submit construction plans for compliance review"
        />

        <div className="p-8 space-y-8">

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">

            <StatCard
              icon={Building2}
              label="Total Plans"
              value={stats.total}
              color="from-indigo-500 to-purple-500"
            />

            <StatCard
              icon={Clock}
              label="Pending"
              value={stats.pending}
              color="from-yellow-500 to-orange-500"
            />

            <StatCard
              icon={CheckCircle2}
              label="Approved"
              value={stats.approved}
              color="from-green-500 to-emerald-500"
            />

            <StatCard
              icon={XCircle}
              label="Rejected"
              value={stats.rejected}
              color="from-red-500 to-rose-500"
            />

          </div>

          {/* MAIN GRID */}
          <div className="grid lg:grid-cols-5 gap-6">

            {/* FORM */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-2 bg-white/70 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-white/40 space-y-5 h-fit"
            >

              <div>

                <h2 className="text-2xl font-bold text-slate-800">
                  Upload New Plan
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Submit blueprints for approval
                </p>

              </div>

              {/* PROJECT NAME */}
              <Input
                label="Project Name"
                name="projectName"
                value={formData.projectName}
                onChange={handleChange}
                placeholder="Skyline Residency"
              />

              {/* LOCATION */}
              <Input
                label="Location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Hyderabad"
              />

              {/* DESCRIPTION */}
              <div>

                <label className="text-sm font-medium text-slate-700">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Project details..."
                  className="mt-2 w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white outline-none focus:ring-2 focus:ring-blue-400 resize-none"
                  required
                />

              </div>

              {/* FILE */}
              <div>

                <label className="text-sm font-medium text-slate-700">
                  Upload Plan (PDF/Image)
                </label>

                <label className="mt-2 flex items-center gap-2 px-4 py-4 rounded-2xl bg-white border border-dashed border-slate-300 cursor-pointer hover:border-blue-500 transition">

                  <FileUp
                    className="text-slate-500"
                    size={18}
                  />

                  <span className="text-sm text-slate-500 truncate">
                    {file ? file.name : "Choose file..."}
                  </span>

                  <input
                    type="file"
                    accept="image/*,application/pdf"
                    onChange={handleFileChange}
                    className="hidden"
                    required
                  />

                </label>

              </div>

              {/* BUTTON */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-2xl font-semibold hover:scale-105 transition"
              >

                <Send size={18} />

                Submit Plan

              </button>

            </form>

            {/* PLANS LIST */}
            <div className="lg:col-span-3 space-y-4">

              <h2 className="text-2xl font-bold text-slate-800">
                Your Submitted Plans
              </h2>

              {plans.length === 0 ? (

                <div className="bg-white/70 rounded-3xl p-10 text-center text-slate-500 shadow-lg">
                  No plans submitted yet.
                </div>

              ) : (

                plans.map((plan) => (

                  <div
                    key={plan._id}
                    className="bg-white/70 backdrop-blur-xl rounded-3xl p-6 shadow-lg border border-white/40"
                  >

                    <div className="flex justify-between items-start gap-4">

                      <div className="flex-1">

                        <h3 className="text-xl font-bold text-slate-800">
                          {plan.projectName}
                        </h3>

                        <div className="flex items-center gap-2 text-sm text-slate-500 mt-2">

                          <MapPin size={15} />

                          {plan.location}

                        </div>

                        <p className="mt-3 text-slate-700">
                          {plan.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-4 text-sm">

                          <span className="text-slate-500">
                            By{" "}
                            <strong>
                              {plan.uploadedBy}
                            </strong>
                          </span>

                          {plan.file && (

                            <a
                              href={`http://localhost:5000/uploads/${plan.file}`}
                              target="_blank"
                              rel="noreferrer"
                              className="text-blue-600 hover:underline flex items-center gap-1"
                            >

                              <ExternalLink size={15} />

                              View Uploaded Plan

                            </a>

                          )}

                        </div>

                      </div>

                      <StatusBadge
                        status={plan.status}
                      />

                    </div>

                  </div>

                ))

              )}

            </div>

          </div>

        </div>

      </main>

    </div>

  );

}

// STAT CARD
function StatCard({
  icon: Icon,
  label,
  value,
  color,
}) {

  return (

    <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-6 shadow-lg border border-white/40">

      <div
        className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center`}
      >

        <Icon
          className="text-white"
          size={22}
        />

      </div>

      <h2 className="text-4xl font-black mt-5 text-slate-800">
        {value}
      </h2>

      <p className="text-slate-500 mt-2">
        {label}
      </p>

    </div>

  );

}

// INPUT
function Input({ label, ...props }) {

  return (

    <div>

      <label className="text-sm font-medium text-slate-700">
        {label}
      </label>

      <input
        {...props}
        className="mt-2 w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white outline-none focus:ring-2 focus:ring-blue-400"
        required
      />

    </div>

  );

}

// STATUS BADGE
function StatusBadge({ status }) {

  const styles = {

    Pending:
      "bg-yellow-100 text-yellow-700 border-yellow-200",

    Approved:
      "bg-green-100 text-green-700 border-green-200",

    Rejected:
      "bg-red-100 text-red-700 border-red-200",

  };

  return (

    <span
      className={`px-3 py-1 rounded-full text-xs font-bold border ${styles[status]}`}
    >
      {status}
    </span>

  );

}

export default Builder;