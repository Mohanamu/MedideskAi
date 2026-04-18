import ScrollReveal from "@/components/ScrollReveal";
import MetricCard from "@/components/MetricCard";
import { motion } from "framer-motion";
import {
  BarChart3, TrendingUp, AlertTriangle, Calendar, 
  Bell, RefreshCw, DollarSign, ToggleRight
} from "lucide-react";
import { useState } from "react";

const heatmapData = [
  { day: "Mon", hours: [20, 35, 65, 80, 90, 75, 60, 45, 30, 15] },
  { day: "Tue", hours: [15, 40, 70, 85, 95, 80, 65, 50, 25, 10] },
  { day: "Wed", hours: [25, 45, 60, 75, 85, 70, 55, 40, 20, 12] },
  { day: "Thu", hours: [18, 38, 68, 82, 88, 72, 58, 42, 28, 14] },
  { day: "Fri", hours: [30, 50, 72, 78, 82, 68, 52, 38, 22, 8] },
];

const riskPatients = [
  { name: "Sarah Johnson", risk: 82, reason: "3 past no-shows, booked 2 weeks out", action: "Extra reminder sent" },
  { name: "Michael Chen", risk: 68, reason: "Evening slot, first-time patient", action: "SMS + WhatsApp reminder" },
  { name: "Priya Patel", risk: 54, reason: "Cancelled last appointment", action: "Reschedule suggestion sent" },
  { name: "James Wilson", risk: 41, reason: "Weather advisory in area", action: "Monitoring" },
];

const revenueData = [
  { month: "Jan", recovered: 4200 },
  { month: "Feb", recovered: 5800 },
  { month: "Mar", recovered: 7100 },
  { month: "Apr", recovered: 6400 },
  { month: "May", recovered: 8900 },
  { month: "Jun", recovered: 11200 },
];

const PredictivePage = () => {
  const [overbookEnabled, setOverbookEnabled] = useState(true);

  return (
    <div className="space-y-6">
      <ScrollReveal>
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Predictive Operations</h1>
          <p className="text-sm text-muted-foreground mt-1">AI-driven forecasting to prevent no-shows and optimize revenue</p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.05}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <MetricCard label="No-Show Rate" value="8.2%" sub="↓ 34% from baseline" icon={<BarChart3 className="w-4 h-4" />} trend="up" />
          <MetricCard label="Revenue Recovered" value="$11.2K" sub="This month via AI" icon={<DollarSign className="w-4 h-4" />} trend="up" />
          <MetricCard label="Reminders Sent" value="284" sub="This week" icon={<Bell className="w-4 h-4" />} trend="neutral" />
          <MetricCard label="Auto-Rebooked" value="23" sub="Slots filled by AI" icon={<RefreshCw className="w-4 h-4" />} trend="up" />
        </div>
      </ScrollReveal>

      <div className="grid lg:grid-cols-3 gap-4">
        {/* Heatmap */}
        <ScrollReveal delay={0.1} className="lg:col-span-2">
          <div className="vitalis-surface rounded-lg p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-emergency" />
                No-Show Risk Heatmap
              </h3>
              <span className="text-xs text-muted-foreground font-mono">This week</span>
            </div>
            <div className="space-y-2">
              <div className="flex gap-1 pl-10">
                {["8am", "9am", "10am", "11am", "12pm", "1pm", "2pm", "3pm", "4pm", "5pm"].map((h) => (
                  <span key={h} className="flex-1 text-[9px] text-muted-foreground text-center font-mono">{h}</span>
                ))}
              </div>
              {heatmapData.map((row) => (
                <div key={row.day} className="flex items-center gap-1">
                  <span className="w-8 text-[10px] font-mono text-muted-foreground">{row.day}</span>
                  <div className="flex gap-1 flex-1">
                    {row.hours.map((val, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + (i * 0.03) }}
                        className="flex-1 h-7 rounded-sm cursor-default"
                        style={{
                          backgroundColor: val > 80 ? `hsl(var(--emergency) / ${val / 100})` :
                            val > 50 ? `hsl(40 80% 55% / ${val / 100})` :
                            `hsl(var(--status-green) / ${val / 100})`
                        }}
                        title={`${val}% risk`}
                      />
                    ))}
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-2 mt-3 justify-end">
                <span className="text-[9px] text-muted-foreground">Low</span>
                <div className="flex gap-0.5">
                  {[20, 40, 60, 80, 95].map((v) => (
                    <div key={v} className="w-4 h-3 rounded-sm" style={{
                      backgroundColor: v > 80 ? `hsl(var(--emergency) / ${v / 100})` :
                        v > 50 ? `hsl(40 80% 55% / ${v / 100})` :
                        `hsl(var(--status-green) / ${v / 100})`
                    }} />
                  ))}
                </div>
                <span className="text-[9px] text-muted-foreground">High</span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Overbook toggle */}
        <ScrollReveal delay={0.15}>
          <div className="space-y-4">
            <div className="vitalis-surface rounded-lg p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-foreground">Auto-Overbook</h3>
                <button
                  onClick={() => setOverbookEnabled(!overbookEnabled)}
                  className={`w-10 h-6 rounded-full transition-colors flex items-center px-0.5 ${
                    overbookEnabled ? "bg-status-green" : "bg-muted"
                  }`}
                >
                  <motion.div
                    animate={{ x: overbookEnabled ? 16 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="w-5 h-5 bg-card rounded-full shadow-sm"
                  />
                </button>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                AI intelligently fills predicted gaps by overbooking low-risk slots. Revenue recovered: <span className="font-mono text-foreground">$11.2K</span> this month.
              </p>
            </div>

            {/* Revenue chart simplified */}
            <div className="vitalis-surface rounded-lg p-5">
              <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-status-green" />
                Revenue Recovered
              </h3>
              <div className="flex items-end gap-2 h-24">
                {revenueData.map((d, i) => (
                  <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${(d.recovered / 12000) * 100}%` }}
                      transition={{ delay: 0.3 + i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full rounded-sm bg-primary/70 min-h-[4px]"
                    />
                    <span className="text-[8px] font-mono text-muted-foreground">{d.month}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Risk patients */}
      <ScrollReveal delay={0.2}>
        <div className="vitalis-surface rounded-lg p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" />
            At-Risk Patients
          </h3>
          <div className="space-y-2">
            {riskPatients.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 + i * 0.05 }}
                className="flex items-center gap-4 p-3 rounded-md hover:bg-accent/50 transition-colors"
              >
                <div className="w-10 h-10 rounded-md bg-accent flex items-center justify-center text-xs font-mono font-bold text-foreground">
                  {p.risk}%
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{p.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{p.reason}</p>
                </div>
                <span className="text-[10px] font-mono text-status-green hidden sm:block">{p.action}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
};

export default PredictivePage;
