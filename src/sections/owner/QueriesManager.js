import { useState } from "react";
import { RefreshCw, Search } from "lucide-react";
import QueryCard from "./QueryCard";

export default function QueriesManager({ enquiries, onChange }) {
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [notesDraft, setNotesDraft] = useState({});
  const [busyId, setBusyId] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [feedback, setFeedback] = useState("");

  const handleRefresh = async () => {
    setRefreshing(true);
    setFeedback("");
    try {
      const res = await fetch("/api/owner/enquiries", { cache: "no-store" });
      const json = await res.json();
      if (res.ok && Array.isArray(json.enquiries)) {
        onChange(json.enquiries);
        setFeedback("Synced latest client queries.");
      }
    } finally {
      setRefreshing(false);
    }
  };

  const counts = {
    all: enquiries.length,
    new: enquiries.filter((e) => e.status === "new").length,
    scheduled: enquiries.filter((e) => e.status === "scheduled").length,
    contacted: enquiries.filter((e) => e.status === "contacted").length,
    closed: enquiries.filter((e) => e.status === "closed").length,
  };

  const filtered = enquiries.filter((item) => {
    if (statusFilter !== "all" && item.status !== statusFilter) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      item.fullName?.toLowerCase().includes(q) ||
      item.phone?.toLowerCase().includes(q) ||
      item.topic?.toLowerCase().includes(q) ||
      item.query?.toLowerCase().includes(q)
    );
  });

  const handleStatusChange = async (id, nextStatus) => {
    setBusyId(id);
    setFeedback("");
    try {
      const res = await fetch("/api/owner/enquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: nextStatus }),
      });
      const json = await res.json();
      if (res.ok && json.enquiry) {
        onChange(enquiries.map((item) => (item.id === id ? json.enquiry : item)));
        setFeedback("Lead status updated.");
      }
    } finally {
      setBusyId("");
    }
  };

  const handleSaveNote = async (item) => {
    setBusyId(item.id);
    setFeedback("");
    const ownerNotes = notesDraft[item.id] ?? item.ownerNotes ?? "";
    try {
      const res = await fetch("/api/owner/enquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id, ownerNotes }),
      });
      const json = await res.json();
      if (res.ok && json.enquiry) {
        onChange(enquiries.map((e) => (e.id === item.id ? json.enquiry : e)));
        setFeedback(`Saved note for ${item.fullName}.`);
      }
    } finally {
      setBusyId("");
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete enquiry from ${item.fullName}?`)) return;
    setBusyId(item.id);
    try {
      const res = await fetch(`/api/owner/enquiries?id=${encodeURIComponent(item.id)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        onChange(enquiries.filter((e) => e.id !== item.id));
        setFeedback(`Removed enquiry from ${item.fullName}.`);
      }
    } finally {
      setBusyId("");
    }
  };

  const kpis = [
    { label: "Total Queries", value: counts.all },
    { label: "New / Unread", value: counts.new, accent: true },
    { label: "Visits Scheduled", value: counts.scheduled },
    { label: "Contacted & Closed", value: counts.contacted + counts.closed },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <div key={k.label} className="bg-white rounded-card p-5 border border-line shadow-soft">
            <div className={`font-display text-3xl font-bold ${k.accent ? "text-gold" : "text-navy"}`}>
              {k.value}
            </div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted mt-1">
              {k.label}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-card p-4 sm:p-5 border border-line shadow-soft flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {["all", "new", "contacted", "scheduled", "closed"].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-1.5 rounded-pill text-xs font-semibold capitalize transition-colors ${
                statusFilter === st ? "bg-navy text-white" : "bg-sand text-ink border border-line hover:border-navy"
              }`}
            >
              {st} ({counts[st] ?? counts.all})
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 w-full lg:w-auto">
          <div className="relative flex-1 lg:w-72">
            <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, phone, query..."
              className="w-full pl-9 pr-3.5 py-2 rounded-pill border border-line bg-sand/50 text-xs text-ink focus:outline-none focus:border-navy"
            />
          </div>
          <button
            type="button"
            onClick={handleRefresh}
            disabled={refreshing}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-pill border border-line bg-sand hover:border-navy text-xs font-semibold text-navy shrink-0"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {feedback && (
        <div className="text-xs font-semibold text-success bg-success/10 border border-success/25 px-4 py-2.5 rounded-card">
          {feedback}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="bg-white rounded-card p-10 border border-line text-center space-y-2 shadow-soft">
          <h3 className="font-display text-xl font-semibold text-navy">No Client Queries Yet</h3>
          <p className="text-xs sm:text-sm text-muted max-w-md mx-auto">
            New enquiries submitted from the website popup, contact section, or project pages will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => (
            <QueryCard
              key={item.id}
              item={item}
              noteDraft={notesDraft[item.id]}
              busy={busyId === item.id}
              onNoteChange={(id, val) => setNotesDraft({ ...notesDraft, [id]: val })}
              onStatusChange={handleStatusChange}
              onSaveNote={handleSaveNote}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
