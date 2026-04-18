import { motion } from "framer-motion";

interface MetricCardProps {
  label: string;
  value: string;
  sub?: string;
  icon: React.ReactNode;
  trend?: "up" | "down" | "neutral";
}

const MetricCard = ({ label, value, sub, icon, trend }: MetricCardProps) => (
  <motion.div
    whileHover={{ y: -2 }}
    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    className="vitalis-surface rounded-lg p-5"
  >
    <div className="flex items-start justify-between mb-3">
      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</span>
      <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center text-primary">
        {icon}
      </div>
    </div>
    <p className="text-2xl font-semibold text-foreground text-display">{value}</p>
    {sub && (
      <p className={`text-xs mt-1 font-mono ${
        trend === "up" ? "text-status-green" : trend === "down" ? "text-emergency" : "text-muted-foreground"
      }`}>
        {sub}
      </p>
    )}
  </motion.div>
);

export default MetricCard;
