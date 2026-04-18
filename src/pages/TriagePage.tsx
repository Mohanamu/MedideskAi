import ScrollReveal from "@/components/ScrollReveal";
import { motion } from "framer-motion";
import {
  Activity, AlertTriangle, Heart, Shield, Mic, 
  Phone, ChevronRight, Radio, Users, Loader2
} from "lucide-react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

const transcriptLines = [
  { text: "Hi, I need to see a doctor today.", sentiment: "neutral", label: "Calm" },
  { text: "I've been having chest pain since morning.", sentiment: "urgent", label: "Urgent" },
  { text: "It gets worse when I breathe deeply.", sentiment: "urgent", label: "Critical" },
  { text: "I'm really scared, is this serious?", sentiment: "anxious", label: "Anxious" },
  { text: "I also feel dizzy and nauseous.", sentiment: "urgent", label: "Emergency" },
];

const emotions = [
  { label: "Calm", value: 15, color: "bg-status-green" },
  { label: "Anxious", value: 35, color: "bg-yellow-500" },
  { label: "Urgent", value: 45, color: "bg-emergency" },
  { label: "Confused", value: 5, color: "bg-primary" },
];

import { API_BASE } from "@/lib/api";

const fetchPatients = async () => {
  const res = await fetch(`${API_BASE}/patients`);
  if (!res.ok) throw new Error('Failed to fetch patients data');
  return res.json();
};

const TriagePage = () => {
  const [activeTranscript, setActiveTranscript] = useState(4);
  const [showEmergency, setShowEmergency] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ['patients'],
    queryFn: fetchPatients
  });

  return (
    <div className="space-y-6">
      <ScrollReveal>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground">AI Triage & Detection</h1>
            <p className="text-sm text-muted-foreground mt-1">Clinical-aware intent detection with real-time emotion analysis</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ y: 1 }}
            onClick={() => setShowEmergency(!showEmergency)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
              showEmergency 
                ? "gradient-emergency text-primary-foreground" 
                : "vitalis-surface text-foreground hover:border-emergency"
            }`}
            style={showEmergency ? {} : { animation: "pulse-glow 1.5s ease-in-out infinite" }}
          >
            <Phone className="w-4 h-4" />
            Take Over
          </motion.button>
        </div>
      </ScrollReveal>

      {/* Emergency banner */}
      {showEmergency && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="rounded-lg gradient-emergency p-4 flex items-center gap-3"
        >
          <AlertTriangle className="w-5 h-5 text-primary-foreground" />
          <div className="flex-1">
            <p className="text-sm font-medium text-primary-foreground">Human Override Active</p>
            <p className="text-xs text-primary-foreground/80">AI agents paused. Manual control enabled.</p>
          </div>
          <button onClick={() => setShowEmergency(false)} className="text-xs text-primary-foreground/80 underline">Resume AI</button>
        </motion.div>
      )}

      <div className="grid lg:grid-cols-5 gap-4">
        {/* Live transcript */}
        <ScrollReveal delay={0.05} className="lg:col-span-3">
          <div className="vitalis-surface rounded-lg p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                <Mic className="w-4 h-4 text-primary" />
                Live Transcript
              </h3>
              <div className="flex items-center gap-2">
                <Radio className="w-3 h-3 text-emergency animate-pulse-glow" />
                <span className="text-xs font-mono text-muted-foreground">Recording</span>
              </div>
            </div>
            <div className="space-y-2">
              {transcriptLines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setActiveTranscript(i)}
                  className={`p-3 rounded-md cursor-pointer transition-all border ${
                    i === activeTranscript ? "border-primary/30 bg-primary/5" : "border-transparent hover:bg-accent/50"
                  } ${
                    line.sentiment === "urgent" ? "border-l-2 border-l-emergency" :
                    line.sentiment === "anxious" ? "border-l-2 border-l-yellow-500" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm text-foreground flex-1">{line.text}</p>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded flex-shrink-0 ${
                      line.sentiment === "urgent" ? "bg-emergency/10 text-emergency" :
                      line.sentiment === "anxious" ? "bg-yellow-500/10 text-yellow-600" :
                      "bg-accent text-muted-foreground"
                    }`}>
                      {line.label}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* AI response */}
            <div className="mt-4 p-4 rounded-md bg-primary/5 border border-primary/10">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-3.5 h-3.5 text-primary" />
                <span className="text-xs font-semibold text-primary">AI Response</span>
              </div>
              <p className="text-sm text-foreground">
                "I understand you're experiencing chest pain with breathing difficulty. This is being flagged as high-priority. 
                I'm connecting you with the earliest available physician immediately. Please stay on the line."
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Sentiment panel */}
        <ScrollReveal delay={0.1} className="lg:col-span-2">
          <div className="space-y-4">
            <div className="vitalis-surface rounded-lg p-5">
              <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                <Heart className="w-4 h-4 text-primary" />
                Emotion Analysis
              </h3>
              <div className="space-y-3">
                {emotions.map((em) => (
                  <div key={em.label}>
                    <div className="flex justify-between mb-1">
                      <span className="text-xs text-muted-foreground">{em.label}</span>
                      <span className="text-xs font-mono text-foreground">{em.value}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-accent rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${em.value}%` }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className={`h-full rounded-full ${em.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="vitalis-surface rounded-lg p-5">
              <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                <Activity className="w-4 h-4 text-emergency" />
                Triage Actions
              </h3>
              <div className="space-y-2">
                {[
                  { action: "High-priority flag set", done: true },
                  { action: "Emergency agent activated", done: true },
                  { action: "Dr. Patel notified", done: true },
                  { action: "Ambulance API standby", done: false },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 py-1.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${item.done ? "bg-status-green" : "bg-yellow-500 animate-pulse-glow"}`} />
                    <span className="text-xs text-foreground">{item.action}</span>
                    {!item.done && <ChevronRight className="w-3 h-3 text-muted-foreground ml-auto" />}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Patient Queue loaded from DB */}
      <ScrollReveal delay={0.15}>
        <div className="vitalis-surface rounded-lg p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              Real-time Patient Triage Queue
            </h3>
            <span className="text-xs text-muted-foreground font-mono bg-accent px-2 py-1 rounded">Synced with DB</span>
          </div>

          {isLoading ? (
            <div className="flex justify-center p-8"><Loader2 className="w-6 h-6 animate-spin text-primary" /></div>
          ) : data?.patients?.length === 0 ? (
            <div className="text-center p-8 text-muted-foreground text-sm">No patients in queue</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-muted-foreground bg-accent/30 rounded-t-md">
                  <tr>
                    <th className="px-4 py-3 font-medium rounded-tl-md">Patient</th>
                    <th className="px-4 py-3 font-medium">Priority</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3 font-medium rounded-tr-md">Clinical Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {data?.patients?.sort((a: any, b: any) => {
                    const p = { critical: 4, high: 3, medium: 2, low: 1 } as Record<string, number>;
                    return (p[b.triagePriority] || 0) - (p[a.triagePriority] || 0);
                  }).map((patient: any) => (
                    <tr key={patient.id} className="border-b border-border hover:bg-accent/10 transition-colors">
                      <td className="px-4 py-3 font-medium text-foreground">
                        {patient.firstName} {patient.lastName}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded text-[10px] font-mono capitalize ${
                          patient.triagePriority === 'critical' ? 'bg-emergency/20 text-emergency' :
                          patient.triagePriority === 'high' ? 'bg-yellow-500/20 text-yellow-600' :
                          patient.triagePriority === 'medium' ? 'bg-primary/20 text-primary' :
                          'bg-accent text-muted-foreground'
                        }`}>
                          {patient.triagePriority}
                        </span>
                      </td>
                      <td className="px-4 py-3 capitalize text-muted-foreground">
                        {patient.status.replace('_', ' ')}
                      </td>
                      <td className="px-4 py-3 text-xs text-muted-foreground max-w-[250px] truncate">
                        {patient.medicalHistorySummary}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </ScrollReveal>
    </div>
  );
};

export default TriagePage;
