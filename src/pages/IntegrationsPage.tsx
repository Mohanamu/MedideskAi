import ScrollReveal from "@/components/ScrollReveal";
import { motion } from "framer-motion";
import {
  Phone, MessageSquare, Globe, Database, Server, Cloud,
  ArrowRight, Zap, Check, FileText
} from "lucide-react";

const inputSources = [
  { name: "Phone Calls", icon: Phone, status: "active", latency: "8ms" },
  { name: "WhatsApp", icon: MessageSquare, status: "active", latency: "12ms" },
  { name: "Web Portal", icon: Globe, status: "active", latency: "5ms" },
  { name: "Document Upload", icon: FileText, status: "active", latency: "45ms" },
];

const ehrSystems = [
  { name: "Epic", status: "connected", records: "12.4K" },
  { name: "Cerner", status: "connected", records: "8.2K" },
  { name: "Athena", status: "connected", records: "5.1K" },
  { name: "Custom EHR", status: "available", records: "—" },
];

const syncLog = [
  { time: "10:42:18", source: "WhatsApp", dest: "Epic", event: "Patient record synced", status: "success" },
  { time: "10:41:55", source: "Phone", dest: "Cerner", event: "Appointment created", status: "success" },
  { time: "10:41:22", source: "Document", dest: "Athena", event: "Insurance data extracted", status: "success" },
  { time: "10:40:58", source: "Web", dest: "Epic", event: "Intake form submitted", status: "success" },
  { time: "10:40:12", source: "WhatsApp", dest: "Cerner", event: "Follow-up scheduled", status: "success" },
];

const IntegrationsPage = () => {
  return (
    <div className="space-y-6">
      <ScrollReveal>
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Universal Integration Layer</h1>
          <p className="text-sm text-muted-foreground mt-1">Plug-and-play adapter connects to any EHR in minutes, not months</p>
        </div>
      </ScrollReveal>

      {/* Stats bar */}
      <ScrollReveal delay={0.05}>
        <div className="vitalis-surface rounded-lg p-4 flex flex-wrap items-center gap-6">
          {[
            { label: "API Latency", value: "12ms" },
            { label: "Sync Status", value: "100%" },
            { label: "Systems Connected", value: "3" },
            { label: "Records Synced Today", value: "1,247" },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">{s.label}:</span>
              <span className="text-sm font-mono font-semibold text-foreground">{s.value}</span>
            </div>
          ))}
        </div>
      </ScrollReveal>

      {/* Main integration view */}
      <ScrollReveal delay={0.1}>
        <div className="vitalis-surface rounded-lg p-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-6 items-center">
            {/* Input sources */}
            <div>
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Input Sources</h3>
              <div className="space-y-2">
                {inputSources.map((src, i) => (
                  <motion.div
                    key={src.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.08 }}
                    className="flex items-center gap-3 p-3 rounded-md bg-accent/50"
                  >
                    <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center text-primary">
                      <src.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{src.name}</p>
                      <p className="text-[10px] font-mono text-muted-foreground">Latency: {src.latency}</p>
                    </div>
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping-dot absolute inline-flex h-full w-full rounded-full bg-status-green opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-status-green" />
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Central adapter */}
            <div className="flex flex-col items-center gap-3 py-4">
              <div className="hidden lg:flex flex-col items-center gap-2">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 rounded-full bg-primary"
                    animate={{ x: [0, 20, 40], opacity: [0, 1, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.6 }}
                  />
                ))}
              </div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="w-16 h-16 rounded-lg gradient-primary flex items-center justify-center shadow-lg"
                style={{ boxShadow: 'var(--shadow-glow)' }}
              >
                <Zap className="w-7 h-7 text-primary-foreground" />
              </motion.div>
              <span className="text-[10px] font-semibold text-primary uppercase tracking-wider">Adapter</span>
              <div className="hidden lg:flex flex-col items-center gap-2">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 rounded-full bg-status-green"
                    animate={{ x: [0, 20, 40], opacity: [0, 1, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.6 }}
                  />
                ))}
              </div>
            </div>

            {/* EHR destinations */}
            <div>
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">EHR Destinations</h3>
              <div className="space-y-2">
                {ehrSystems.map((ehr, i) => (
                  <motion.div
                    key={ehr.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.08 }}
                    className="flex items-center gap-3 p-3 rounded-md bg-accent/50"
                  >
                    <div className="w-8 h-8 rounded-md bg-accent flex items-center justify-center text-foreground">
                      {ehr.status === "connected" ? <Server className="w-4 h-4" /> : <Cloud className="w-4 h-4" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{ehr.name}</p>
                      <p className="text-[10px] font-mono text-muted-foreground">{ehr.records} records</p>
                    </div>
                    {ehr.status === "connected" ? (
                      <Check className="w-4 h-4 text-status-green" />
                    ) : (
                      <span className="text-[10px] text-muted-foreground">Available</span>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Sync log */}
      <ScrollReveal delay={0.15}>
        <div className="vitalis-surface rounded-lg p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
            <Database className="w-4 h-4 text-primary" />
            Sync Ledger
          </h3>
          <div className="space-y-1">
            {syncLog.map((item, i) => (
              <div key={i} className="flex items-center gap-3 py-2.5 px-3 rounded-md hover:bg-accent/50 transition-colors">
                <span className="text-[11px] font-mono text-muted-foreground w-16 flex-shrink-0">{item.time}</span>
                <span className="text-xs font-medium text-foreground w-20">{item.source}</span>
                <ArrowRight className="w-3 h-3 text-primary flex-shrink-0" />
                <span className="text-xs font-medium text-foreground w-16">{item.dest}</span>
                <span className="text-xs text-muted-foreground flex-1 truncate">{item.event}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-status-green flex-shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
};

export default IntegrationsPage;
