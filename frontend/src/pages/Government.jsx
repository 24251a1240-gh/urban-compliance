import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  Search,
  FileText,
  Building2,
  CheckCircle2,
  XCircle,
  Clock,
  MapPin,
  ExternalLink,
  Users,
} from "lucide-react";

const FILTERS = [
  "All",
  "Pending",
  "Approved",
  "Rejected",
];

function Government() {

  const [reports, setReports] = useState([]);
  const [builderPlans, setBuilderPlans] = useState([]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // FETCH REPORTS
  const fetchReports = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/api/reports"
      );

      const data = await response.json();

      setReports(data);

    } catch (error) {

      console.log(error);

    }

  };

  // FETCH BUILDER PLANS
  const fetchBuilderPlans = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/api/builder-plans"
      );

      const data = await response.json();

      setBuilderPlans(data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchReports();
    fetchBuilderPlans();

  }, []);

  // UPDATE REPORT STATUS
  const updateReportStatus = async (
    id,
    status
  ) => {

    try {

      const token = localStorage.getItem("token");

      await fetch(
        `http://localhost:5000/api/report/${id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            status,
          }),
        }
      );

      fetchReports();

    } catch (error) {

      console.log(error);

      alert("Error updating report");

    }

  };

  // UPDATE BUILDER STATUS
  const updateBuilderStatus = async (
    id,
    status
  ) => {

    try {

      const token = localStorage.getItem("token");

      await fetch(
        `http://localhost:5000/api/builder-plan/${id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            status,
          }),
        }
      );

      fetchBuilderPlans();

    } catch (error) {

      console.log(error);

      alert("Error updating builder plan");

    }

  };

  // STATS
  const stats = {

    citizens: new Set(
      reports.map((r) => r.reporter)
    ).size,

    complaints: reports.length,

    plans: builderPlans.length,

    pending:
      reports.filter(
        (r) => r.status === "Pending"
      ).length +
      builderPlans.filter(
        (p) => p.status === "Pending"
      ).length,

  };

  // FILTERS
  const matches = (status) =>
    filter === "All" || status === filter;

  const matchSearch = (text) =>
    text
      ?.toLowerCase()
      .includes(search.toLowerCase());

  const visibleReports = reports.filter(
    (r) =>
      matches(r.status) &&
      (
        matchSearch(r.location) ||
        matchSearch(r.reporter)
      )
  );

  const visiblePlans = builderPlans.filter(
    (p) =>
      matches(p.status) &&
      (
        matchSearch(p.location) ||
        matchSearch(p.projectName)
      )
  );

  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200">

      {/* SIDEBAR */}
      <Sidebar />

      <main className="ml-0">

        {/* NAVBAR */}
        <Navbar
          title="Government Console"
          subtitle="Review and manage urban compliance"
        />

        <div className="p-8 space-y-8">

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">

            <StatCard
              icon={Users}
              label="Active Citizens"
              value={stats.citizens}
              color="from-blue-500 to-cyan-500"
            />

            <StatCard
              icon={FileText}
              label="Total Complaints"
              value={stats.complaints}
              color="from-violet-500 to-fuchsia-500"
            />

            <StatCard
              icon={Building2}
              label="Builder Plans"
              value={stats.plans}
              color="from-indigo-500 to-purple-500"
            />

            <StatCard
              icon={Clock}
              label="Awaiting Review"
              value={stats.pending}
              color="from-yellow-500 to-orange-500"
            />

          </div>

          {/* SEARCH + FILTER */}
          <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-4 border border-white/40 shadow-lg flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">

            {/* SEARCH */}
            <div className="flex items-center gap-2 px-3 py-3 rounded-xl bg-white border border-slate-200 flex-1">

              <Search
                className="text-slate-400"
                size={18}
              />

              <input
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="Search by location, reporter or project..."
                className="bg-transparent outline-none flex-1"
              />

            </div>

            {/* FILTERS */}
            <div className="flex gap-2 flex-wrap">

              {FILTERS.map((f) => (

                <button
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

          {/* COMPLAINTS */}
          <section>

            <SectionTitle
              icon={FileText}
              title="Citizen Complaints"
              count={visibleReports.length}
            />

            <div className="grid md:grid-cols-2 gap-4">

              {visibleReports.length === 0 ? (

                <EmptyCard text="No complaints found." />

              ) : (

                visibleReports.map((report) => (

                  <div
                    key={report._id}
                    className="bg-white/70 backdrop-blur-xl rounded-3xl p-6 shadow-lg border border-white/40"
                  >

                    <div className="flex justify-between items-start gap-4">

                      <div className="flex-1">

                        <div className="flex items-center gap-2 text-sm text-slate-500">

                          <MapPin size={15} />

                          {report.location}

                          <span>•</span>

                          {report.buildingType}

                        </div>

                        <p className="mt-3 text-slate-700">
                          {report.description}
                        </p>

                        <p className="mt-3 text-xs text-slate-400">
                          By {report.reporter}
                        </p>

                      </div>

                      <StatusBadge
                        status={report.status}
                      />

                    </div>

                    <Actions
                      onApprove={() =>
                        updateReportStatus(
                          report._id,
                          "Approved"
                        )
                      }
                      onReject={() =>
                        updateReportStatus(
                          report._id,
                          "Rejected"
                        )
                      }
                      disabled={
                        report.status !== "Pending"
                      }
                    />

                  </div>

                ))

              )}

            </div>

          </section>

          {/* BUILDER PLANS */}
          <section>

            <SectionTitle
              icon={Building2}
              title="Builder Plans"
              count={visiblePlans.length}
            />

            <div className="grid md:grid-cols-2 gap-4">

              {visiblePlans.length === 0 ? (

                <EmptyCard text="No builder plans found." />

              ) : (

                visiblePlans.map((plan) => (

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

                    <Actions
                      onApprove={() =>
                        updateBuilderStatus(
                          plan._id,
                          "Approved"
                        )
                      }
                      onReject={() =>
                        updateBuilderStatus(
                          plan._id,
                          "Rejected"
                        )
                      }
                      disabled={
                        plan.status !== "Pending"
                      }
                    />

                  </div>

                ))

              )}

            </div>

          </section>

        </div>

      </main>

    </div>

  );

}

// SECTION TITLE
function SectionTitle({
  icon: Icon,
  title,
  count,
}) {

  return (

    <div className="flex items-center gap-2 mb-4 px-1">

      <Icon
        className="text-blue-600"
        size={18}
      />

      <h3 className="font-bold text-xl">
        {title}
      </h3>

      <span className="text-xs px-2 py-1 rounded-full bg-slate-200">
        {count}
      </span>

    </div>

  );

}

// ACTION BUTTONS
function Actions({
  onApprove,
  onReject,
  disabled,
}) {

  return (

    <div className="mt-5 flex gap-3">

      <button
        onClick={onApprove}
        disabled={disabled}
        className="flex-1 py-3 rounded-xl text-sm font-semibold bg-green-500 text-white hover:bg-green-600 transition disabled:opacity-40"
      >

        Approve

      </button>

      <button
        onClick={onReject}
        disabled={disabled}
        className="flex-1 py-3 rounded-xl text-sm font-semibold bg-red-500 text-white hover:bg-red-600 transition disabled:opacity-40"
      >

        Reject

      </button>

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
      className={`px-3 py-1 rounded-full text-xs font-bold border whitespace-nowrap ${styles[status]}`}
    >
      {status}
    </span>

  );

}

// EMPTY CARD
function EmptyCard({ text }) {

  return (

    <div className="bg-white/70 rounded-3xl p-10 text-center text-slate-500 shadow-lg md:col-span-2">
      {text}
    </div>

  );

}

export default Government;