import { useQuery } from "@tanstack/react-query";
import ScrollReveal from "@/components/ScrollReveal";
import MetricCard from "@/components/MetricCard";
import {
  Calendar, ShieldCheck, Clock, Users, Activity, Brain,
  ArrowRight, Zap, AlertTriangle, TrendingUp, Loader2, User
} from "lucide-react";
import { motion } from "framer-motion";

const IconMap: Record<string, any> = {
  Calendar, ShieldCheck, Clock, Users, Activity, Brain, TrendingUp, AlertTriangle
};

import { API_BASE } from "@/lib/api";

const fetchDashboard = async () => {
  const res = await fetch(`${API_BASE}/dashboard`);
  if (!res.ok) throw new Error('Failed to fetch dashboard');
  return res.json();
};

const DashboardPage = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['dashboard'],
    queryFn: fetchDashboard
  });

  if (isLoading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex flex-col h-[80vh] items-center justify-center text-muted-foreground">
        <AlertTriangle className="w-8 h-8 mb-4 opacity-50" />
        <p>Failed to load dashboard data.</p>
      </div>
    );
  }

  const { activityLog, metrics, liveAgents } = data;

  return (
    <div className="space-y-6">
      {/* Header */}
      <ScrollReveal>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground">The Pulse</h1>
            <p className="text-sm text-muted-foreground mt-1">System Status: <span className="text-status-green font-medium">Autonomous</span></p>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 vitalis-surface rounded-md">
            <Clock className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-xs font-mono text-muted-foreground">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
            </span>
          </div>
        </div>
      </ScrollReveal>

      {/* Waveform banner */}
      <ScrollReveal delay={0.05}>
        <div className="vitalis-surface rounded-lg p-6 relative overflow-hidden">
          <div className="flex items-center gap-4">
            <div className="flex items-end gap-[3px] h-8">
              {Array.from({ length: 24 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-[3px] rounded-full bg-primary/60"
                  animate={{ height: [8, Math.random() * 24 + 8, 8] }}
                  transition={{ duration: 1.2 + Math.random() * 0.5, repeat: Infinity, delay: i * 0.08, ease: "easeInOut" }}
                />
              ))}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">AI Voice Activity — Live</p>
              <p className="text-xs text-muted-foreground">Processing 3 concurrent patient interactions</p>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-status-green/10 border border-status-green/20">
              <Zap className="w-3 h-3 text-status-green" />
              <span className="text-xs font-mono text-status-green">0 interventions</span>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Metrics */}
      <ScrollReveal delay={0.1}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {metrics.map((metric: any) => {
            const IconComponent = IconMap[metric.iconName] || Activity;
            return (
              <MetricCard 
                key={metric.id}
                label={metric.label} 
                value={metric.value} 
                sub={metric.subText} 
                icon={<IconComponent className="w-4 h-4" />} 
                trend={metric.trend} 
              />
            );
          })}
        </div>
      </ScrollReveal>

      <div className="grid lg:grid-cols-3 gap-4">
        {/* Live agents */}
        <ScrollReveal delay={0.15} className="lg:col-span-1">
          <div className="vitalis-surface rounded-lg p-5 h-full">
            <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <Activity className="w-4 h-4 text-primary" />
              Live Agents
            </h3>
            <div className="space-y-3">
              {liveAgents.map((agent: any) => {
                const AgentIcon = IconMap[agent.icon] || User;
                return (
                  <div key={agent.name} className="flex items-center gap-3 p-3 rounded-md bg-accent/50">
                    <div className={`w-8 h-8 rounded-md bg-accent flex items-center justify-center ${agent.color}`}>
                      <AgentIcon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">{agent.name}</p>
                      <p className="text-xs text-muted-foreground">{agent.tasks} active tasks</p>
                    </div>
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping-dot absolute inline-flex h-full w-full rounded-full bg-status-green opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-status-green" />
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Activity ledger */}
        <ScrollReveal delay={0.2} className="lg:col-span-2">
          <div className="vitalis-surface rounded-lg p-5 h-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary" />
                Activity Ledger
              </h3>
              <span className="text-xs text-muted-foreground font-mono">Live</span>
            </div>
            <div className="space-y-1 max-h-[320px] overflow-y-auto scrollbar-thin">
              {activityLog.map((item: any, i: number) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center gap-3 py-2.5 px-3 rounded-md hover:bg-accent/50 transition-colors group"
                >
                  <span className="text-[11px] font-mono text-muted-foreground w-16 flex-shrink-0">{item.eventTime}</span>
                  <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                    item.status === "urgent" ? "bg-emergency" : item.status === "alert" ? "bg-yellow-500" : "bg-status-green"
                  }`} />
                  <span className="text-sm text-foreground flex-1 min-w-0 truncate">{item.eventDescription}</span>
                  <span className="text-[10px] font-mono text-muted-foreground hidden sm:block">{item.agent}</span>
                  <ArrowRight className="w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default DashboardPage;
