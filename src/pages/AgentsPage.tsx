import { useNavigate } from "react-router-dom";
import ScrollReveal from "@/components/ScrollReveal";
import { motion } from "framer-motion";
import {
  Calendar, CreditCard, ShieldCheck, MessageSquare, AlertTriangle,
  ArrowRight, Zap
} from "lucide-react";

const agents = [
  { id: "scheduling", name: "Scheduling Agent", icon: Calendar, color: "bg-primary", tasks: 12, status: "Processing appointment for Patient #4281" },
  { id: "billing", name: "Billing Agent", icon: CreditCard, color: "bg-emerald-500", tasks: 8, status: "Generating estimate — $245.00" },
  { id: "insurance", name: "Insurance Agent", icon: ShieldCheck, color: "bg-blue-500", tasks: 6, status: "Verifying BlueCross #BC-9821" },
  { id: "communication", name: "Communication Agent", icon: MessageSquare, color: "bg-violet-500", tasks: 15, status: "Sending reminder via WhatsApp" },
  { id: "emergency", name: "Emergency Agent", icon: AlertTriangle, color: "bg-emergency", tasks: 1, status: "Monitoring — no active emergencies" },
];

const handoffs = [
  { from: "Scheduling", to: "Billing", reason: "Appointment confirmed → Generate billing estimate" },
  { from: "Insurance", to: "Billing", reason: "Eligibility verified → Apply coverage to invoice" },
  { from: "Communication", to: "Scheduling", reason: "Patient responded 'Yes' → Confirm slot" },
  { from: "Emergency", to: "Communication", reason: "Emergency flagged → Notify staff immediately" },
];

const chainOfThought = [
  { time: "10:42:18", thought: "Patient requested morning appointment with Dr. Smith." },
  { time: "10:42:19", thought: "Dr. Smith is OOO on requested date. Checking Dr. Jones..." },
  { time: "10:42:20", thought: "Dr. Jones available at 9:30 AM. Patient history shows preference for early slots." },
  { time: "10:42:21", thought: "Booking confirmed. Handing off to Billing Agent for estimate." },
  { time: "10:42:22", thought: "Billing Agent: Insurance on file — BlueCross PPO. Checking coverage..." },
  { time: "10:42:23", thought: "Coverage confirmed. Co-pay: $25. Sending confirmation to Communication Agent." },
];

const AgentsPage = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <ScrollReveal>
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Multi-Agent Orchestrator</h1>
          <p className="text-sm text-muted-foreground mt-1">5 specialized agents collaborating in real-time like a hospital team</p>
        </div>
      </ScrollReveal>

      {/* Agent nodes */}
      <ScrollReveal delay={0.05}>
        <div className="vitalis-surface rounded-lg p-6">
          <h3 className="text-sm font-semibold text-foreground mb-5">Agent Network</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {agents.map((agent, i) => (
              <motion.div
                key={agent.id}
                onClick={() => navigate(`/agents/${agent.id}`)}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -3 }}
                className="p-4 rounded-lg border border-border bg-card hover:border-primary/30 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className={`w-8 h-8 rounded-md ${agent.color} flex items-center justify-center`}>
                    <agent.icon className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping-dot absolute inline-flex h-full w-full rounded-full bg-status-green opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-status-green" />
                  </span>
                </div>
                <p className="text-xs font-semibold text-foreground mb-1">{agent.name}</p>
                <p className="text-[10px] text-muted-foreground leading-relaxed">{agent.status}</p>
                <div className="mt-2 text-[10px] font-mono text-muted-foreground">{agent.tasks} tasks</div>
              </motion.div>
            ))}
          </div>

          {/* Connection lines (simplified) */}
          <div className="mt-4 flex flex-wrap gap-2 justify-center">
            {handoffs.map((h, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent text-xs text-muted-foreground"
              >
                <span className="font-medium text-foreground">{h.from}</span>
                <ArrowRight className="w-3 h-3 text-primary" />
                <span className="font-medium text-foreground">{h.to}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </ScrollReveal>

      <div className="grid lg:grid-cols-2 gap-4">
        {/* Handoff log */}
        <ScrollReveal delay={0.1}>
          <div className="vitalis-surface rounded-lg p-5 h-full">
            <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary" />
              Agent Handoffs
            </h3>
            <div className="space-y-3">
              {handoffs.map((h, i) => (
                <div key={i} className="p-3 rounded-md bg-accent/50">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold text-primary">{h.from}</span>
                    <ArrowRight className="w-3 h-3 text-muted-foreground" />
                    <span className="text-xs font-semibold text-primary">{h.to}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{h.reason}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Chain of thought */}
        <ScrollReveal delay={0.15}>
          <div className="vitalis-surface rounded-lg p-5 h-full">
            <h3 className="text-sm font-semibold text-foreground mb-4">Logic Log — Chain of Thought</h3>
            <div className="space-y-2">
              {chainOfThought.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="flex gap-3 py-2 border-l-2 border-primary/20 pl-3"
                >
                  <span className="text-[10px] font-mono text-muted-foreground w-16 flex-shrink-0">{item.time}</span>
                  <p className="text-xs text-foreground italic">{item.thought}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default AgentsPage;
