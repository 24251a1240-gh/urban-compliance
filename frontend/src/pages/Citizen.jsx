import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  FileText,
  Clock,
  CheckCircle2,
  XCircle,
  Search,
  Send,
  MapPin,
} from "lucide-react";

const BUILDING_TYPES = [
  "Residential",
  "Commercial",
  "Industrial",
  "Mixed-Use",
  "Institutional",
];

const FILTERS = ["All", "Pending", "Approved", "Rejected"];

function Citizen() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [reports, setReports] = useState([]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [formData, setFormData] = useState({
    location: "",
    description: "",
    buildingType: "Residential",
    reporter: user?.name || "",
  });

  // FETCH REPORTS
  const fetchReports = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/reports"
      );

      const data = await response.json();

      const myReports = data.filter(
        (report) => report.reporter === user?.name
      );

      setReports(myReports);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // SUBMIT REPORT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/reports",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify(formData),
        }
      );

      await response.json();

      alert("Complaint submitted successfully!");

      setFormData({
        location: "",
        description: "",
        buildingType: "Residential",
        reporter: user?.name || "",
      });

      fetchReports();
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  // STATS
  const stats = {
    total: reports.length,

    pending: reports.filter(
      (r) => r.status === "Pending"
    ).length,

    approved: reports.filter(
      (r) => r.status === "Approved"
    ).length,

    rejected: reports.filter(
      (r) => r.status === "Rejected"
    ).length,
  };

  // FILTER + SEARCH
  const visibleReports = reports
    .filter(
      (r) =>
        filter === "All" || r.status === filter
    )
    .filter((r) =>
      r.location
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200">
      
      {/* SIDEBAR */}
      <Sidebar />

      <main className="ml-0">

        {/* NAVBAR */}
        <Navbar
          title="Citizen Dashboard"
          subtitle="Report violations and track compliance in your area"
        />

        <div className="p-8 space-y-8">

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">

            <StatCard
              icon={FileText}
              label="Total Reports"
              value={stats.total}
              color="from-blue-500 to-cyan-500"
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
              color="from-rose-500 to-red-500"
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
                  File a Complaint
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Report illegal construction or violations
                </p>
              </div>

              {/* LOCATION */}
              <Input
                label="Location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Enter location"
              />

              {/* DESCRIPTION */}
              <div>
                <label className="text-sm font-medium text-slate-700">
                  Description
                </label>

                <textarea
                  name="description"
                  rows="5"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe the issue..."
                  className="mt-2 w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white outline-none focus:ring-2 focus:ring-blue-400 resize-none"
                  required
                />
              </div>

              {/* BUILDING TYPE */}
              <div>
                <label className="text-sm font-medium text-slate-700">
                  Building Type
                </label>

                <select
                  name="buildingType"
                  value={formData.buildingType}
                  onChange={handleChange}
                  className="mt-2 w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white outline-none focus:ring-2 focus:ring-blue-400"
                >
                  {BUILDING_TYPES.map((type) => (
                    <option key={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-2xl font-semibold hover:scale-105 transition"
              >
                <Send size={18} />
                Submit Complaint
              </button>

            </form>

            {/* REPORTS */}
            <div className="lg:col-span-3 space-y-5">

              {/* SEARCH + FILTER */}
              <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-4 border border-white/40 shadow-lg">

                <div className="flex flex-col md:flex-row gap-4">

                  {/* SEARCH */}
                  <div className="flex items-center flex-1 bg-white rounded-xl px-4 py-3 border border-slate-200">

                    <Search
                      className="text-slate-400 mr-2"
                      size={18}
                    />

                    <input
                      type="text"
                      placeholder="Search by location..."
                      value={search}
                      onChange={(e) =>
                        setSearch(e.target.value)
                      }
                      className="w-full outline-none bg-transparent"
                    />

                  </div>

                  {/* FILTER BUTTONS */}
                  <div className="flex gap-2 flex-wrap">

                    {FILTERS.map((f) => (
                      <button
                        type="button"
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                          filter === f
                            ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
                            : "bg-white border border-slate-200"
                        }`}
                      >
                        {f}
                      </button>
                    ))}

                  </div>

                </div>

              </div>

              {/* REPORT LIST */}
              <div className="space-y-4">

                {visibleReports.length === 0 ? (
                  <div className="bg-white/70 rounded-3xl p-10 text-center text-slate-500 shadow-lg">
                    No complaints found.
                  </div>
                ) : (
                  visibleReports.map((report) => (
                    <div
                      key={report._id}
                      className="bg-white/70 backdrop-blur-xl rounded-3xl p-6 shadow-lg border border-white/40"
                    >

                      <div className="flex justify-between items-start gap-4">

                        <div className="flex-1">

                          <div className="flex items-center text-sm text-slate-500 gap-2">

                            <MapPin size={15} />

                            {report.location}

                            <span>•</span>

                            {report.buildingType}

                          </div>

                          <p className="mt-3 text-slate-700">
                            {report.description}
                          </p>

                          <p className="mt-3 text-xs text-slate-400">
                            Reporter: {report.reporter}
                          </p>

                        </div>

                        <StatusBadge
                          status={report.status}
                        />

                      </div>

                    </div>
                  ))
                )}

              </div>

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
        <Icon className="text-white" size={22} />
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

export default Citizen;