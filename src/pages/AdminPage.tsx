import { useQuery } from "@tanstack/react-query";
import ScrollReveal from "@/components/ScrollReveal";
import MetricCard from "@/components/MetricCard";
import { motion } from "framer-motion";
import {
  Users, Clock, TrendingUp, Brain, BarChart3, Lightbulb,
  Activity, Zap, AlertTriangle, Loader2
} from "lucide-react";

const IconMap: Record<string, any> = {
  Users, Clock, TrendingUp, Brain, BarChart3, Lightbulb, Activity, Zap
};

import { API_BASE } from "@/lib/api";

const fetchAdmin = async () => {
  const res = await fetch(`${API_BASE}/admin`);
  if (!res.ok) throw new Error('Failed to fetch admin data');
  return res.json();
};

const AdminPage = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['admin'],
    queryFn: fetchAdmin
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
        <p>Failed to load admin data.</p>
      </div>
    );
  }

  const { metrics, insights, peakHours, flowStages } = data;

  return (
    <div className="space-y-6">
      <ScrollReveal>
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Admin & AI Insights</h1>
          <p className="text-sm text-muted-foreground mt-1">Digital twin of your front desk — powered by continuous learning</p>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.05}>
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

      <div className="grid lg:grid-cols-2 gap-4">
        {/* Peak load chart */}
        <ScrollReveal delay={0.1}>
          <div className="vitalis-surface rounded-lg p-5 h-full">
            <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <Activity className="w-4 h-4 text-primary" />
              Patient Load Distribution
            </h3>
            <div className="flex items-end gap-1.5 h-32">
              {peakHours.map((h: any, i: number) => (
                <div key={h.hour} className="flex-1 flex flex-col items-center gap-1">
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h.load}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className={`w-full rounded-sm ${
                      h.load > 85 ? "bg-emergency/70" : h.load > 60 ? "bg-primary/70" : "bg-primary/30"
                    }`}
                  />
                  <span className="text-[7px] font-mono text-muted-foreground">{h.hour}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 p-2 rounded bg-accent/50 text-center">
              <span className="text-[10px] font-mono text-muted-foreground">Peak load: <strong className="text-foreground">10:15 AM</strong> — AI handling 100% of volume</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Patient flow funnel */}
        <ScrollReveal delay={0.15}>
          <div className="vitalis-surface rounded-lg p-5 h-full">
            <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-primary" />
              Patient Flow — Digital Twin
            </h3>
            <div className="space-y-2">
              {flowStages.map((stage: any, i: number) => (
                <div key={stage.label}>
                  <div className="flex justify-between mb-1">
                    <span className="text-xs text-foreground">{stage.label}</span>
                    <span className="text-[10px] font-mono text-muted-foreground">{stage.count} ({stage.percentage}%)</span>
                  </div>
                  <div className="w-full h-3 bg-accent rounded-sm overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${stage.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full rounded-sm bg-primary/60"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* AI Insights */}
      <ScrollReveal delay={0.2}>
        <div className="vitalis-surface rounded-lg p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-primary" />
            AI Recommendations
          </h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {insights.map((insight: any, i: number) => (
              <motion.div
                key={insight.id || i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.08 }}
                className="p-4 rounded-md bg-accent/50 border border-border hover:border-primary/20 transition-all"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-3 h-3 text-primary" />
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                    insight.impact === "High" ? "bg-primary/10 text-primary" : "bg-accent text-muted-foreground"
                  }`}>
                    {insight.impact} Impact
                  </span>
                </div>
                <h4 className="text-sm font-semibold text-foreground mb-1">{insight.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{insight.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
};

export default AdminPage;
