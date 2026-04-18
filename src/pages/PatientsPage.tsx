import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { createPortal } from "react-dom";
import ScrollReveal from "@/components/ScrollReveal";
import { Search, Filter, Loader2, AlertTriangle, UserPlus, Phone, Calendar, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";

import { API_BASE } from "@/lib/api";

/* ─── API helpers ─── */
const fetchPatients = async () => {
  const res = await fetch(`${API_BASE}/patients`);
  if (!res.ok) throw new Error("Failed to fetch patients data");
  return res.json();
};

const createPatient = async (data: any) => {
  const res = await fetch(`${API_BASE}/patients`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create patient");
  return res.json();
};

/* ─── Custom portal-based modal — not affected by any parent CSS transforms ─── */
function AddPatientModal({
  isOpen,
  onClose,
  onSubmit,
  isPending,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  isPending: boolean;
}) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    contact: "",
    medicalHistorySummary: "",
    triagePriority: "medium",
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  const handleClose = () => {
    setForm({ firstName: "", lastName: "", dob: "", contact: "", medicalHistorySummary: "", triagePriority: "medium" });
    onClose();
  };

  const inputCls =
    "w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition";

  return createPortal(
    <div
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 99999,
      }}
    >
      {/* Backdrop */}
      <div
        onClick={handleClose}
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.75)",
          backdropFilter: "blur(4px)",
        }}
      />

      {/* Modal panel */}
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 520,
          maxHeight: "88vh",
          overflowY: "auto",
          borderRadius: 14,
          border: "1px solid rgba(255,255,255,0.08)",
          background: "hsl(var(--background))",
          boxShadow: "0 30px 90px rgba(0,0,0,0.7)",
          padding: "28px 28px 24px",
          margin: "0 16px",
        }}
      >
        {/* Close button */}
        <button
          onClick={handleClose}
          style={{ position: "absolute", top: 16, right: 16 }}
          className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-primary" /> Add New Patient
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Enter the patient's details below to register them.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">First Name *</label>
              <input
                required
                className={inputCls}
                placeholder="e.g. John"
                value={form.firstName}
                onChange={(e) => setForm({ ...form, firstName: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Last Name *</label>
              <input
                required
                className={inputCls}
                placeholder="e.g. Smith"
                value={form.lastName}
                onChange={(e) => setForm({ ...form, lastName: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Date of Birth</label>
              <input
                type="date"
                className={inputCls}
                value={form.dob}
                onChange={(e) => setForm({ ...form, dob: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Contact Phone</label>
              <input
                type="tel"
                className={inputCls}
                placeholder="+91 98765 43210"
                value={form.contact}
                onChange={(e) => setForm({ ...form, contact: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Triage Priority</label>
            <select
              className={inputCls}
              value={form.triagePriority}
              onChange={(e) => setForm({ ...form, triagePriority: e.target.value })}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Medical Notes</label>
            <textarea
              rows={3}
              className={inputCls + " resize-none"}
              placeholder="Brief clinical history, allergies, current medications..."
              value={form.medicalHistorySummary}
              onChange={(e) => setForm({ ...form, medicalHistorySummary: e.target.value })}
            />
          </div>

          <div className="flex gap-3 justify-end pt-2 border-t border-border">
            <Button type="button" variant="ghost" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isPending} className="min-w-[130px]">
              {isPending ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : (
                <UserPlus className="w-4 h-4 mr-2" />
              )}
              Save Patient
            </Button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}

/* ─── Main page ─── */
const PatientsPage = () => {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data, isLoading, error } = useQuery({
    queryKey: ["patients"],
    queryFn: fetchPatients,
  });

  const mutation = useMutation({
    mutationFn: createPatient,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["patients"] });
      setIsModalOpen(false);
      toast.success("Patient added successfully");
    },
    onError: () => {
      toast.error("Failed to add patient. Please check all fields.");
    },
  });

  return (
    <div className="space-y-6">
      <ScrollReveal>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Patient Directory</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Manage and view all patients interacting with AI agents.
            </p>
          </div>
          <Button className="flex items-center gap-2 shrink-0" onClick={() => setIsModalOpen(true)}>
            <UserPlus className="w-4 h-4" /> Add Patient
          </Button>
        </div>
      </ScrollReveal>

      {/* Portal modal — rendered directly into document.body */}
      <AddPatientModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={(formData) => mutation.mutate(formData)}
        isPending={mutation.isPending}
      />

      <ScrollReveal delay={0.1}>
        <div className="vitalis-surface rounded-lg p-5">
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search patient name, ID, or condition..."
                className="w-full bg-accent/30 border border-border rounded-md py-2 pl-9 pr-4 text-sm focus:outline-none focus:border-primary/50 transition-colors"
              />
            </div>
            <Button variant="outline" className="flex items-center gap-2">
              <Filter className="w-4 h-4" /> Filter
            </Button>
          </div>

          {isLoading ? (
            <div className="flex justify-center p-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : error || !data ? (
            <div className="flex flex-col items-center justify-center p-12 text-muted-foreground">
              <AlertTriangle className="w-8 h-8 mb-4 opacity-50" />
              <p>Failed to load patient directory.</p>
            </div>
          ) : data.patients.length === 0 ? (
            <div className="text-center p-12 text-muted-foreground">
              <UserPlus className="w-10 h-10 mx-auto mb-3 opacity-20" />
              <p>
                No patients yet. Click <strong>Add Patient</strong> to get started.
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...data.patients]
                .sort(
                  (a: any, b: any) =>
                    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
                )
                .map((patient: any) => (
                  <div
                    key={patient.id}
                    className="p-4 rounded-lg bg-accent/30 border border-border hover:border-primary/30 transition-all hover:shadow-md cursor-pointer group"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                          {patient.firstName?.[0]}
                          {patient.lastName?.[0]}
                        </div>
                        <div>
                          <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
                            {patient.firstName} {patient.lastName}
                          </h3>
                          <p className="text-xs text-muted-foreground">DOB: {patient.dob || "—"}</p>
                        </div>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-mono capitalize ${
                          patient.status === "in_consultation"
                            ? "bg-status-green/20 text-status-green"
                            : patient.status === "waiting"
                            ? "bg-yellow-500/20 text-yellow-600"
                            : patient.status === "discharged"
                            ? "bg-accent text-muted-foreground"
                            : "bg-primary/20 text-primary"
                        }`}
                      >
                        {patient.status?.replace("_", " ")}
                      </span>
                    </div>

                    <div className="space-y-2 mt-4 pt-4 border-t border-border border-dashed">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Phone className="w-3.5 h-3.5" /> {patient.contact || "No contact on file"}
                      </div>
                      <div className="flex items-start gap-2 text-xs text-muted-foreground leading-relaxed">
                        <Calendar className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span className="line-clamp-2">
                          {patient.medicalHistorySummary || "No clinical notes."}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      </ScrollReveal>
    </div>
  );
};

export default PatientsPage;
