import ScrollReveal from "@/components/ScrollReveal";
import {
  Calendar, ShieldCheck, Brain, Activity, Network, BarChart3,
  MessageSquare, Globe, FileText, AlertTriangle, Heart, Zap,
  Bot, Phone, Lock, TrendingUp, ArrowRight
} from "lucide-react";

const features = [
  {
    title: "Intelligent Scheduling",
    desc: "AI schedules, reschedules, and cancels appointments autonomously. Understands patient preferences and doctor availability patterns.",
    icon: Calendar,
    span: "col-span-1",
    stat: "42 appointments/day",
  },
  {
    title: "Insurance Verification",
    desc: "Instant OCR extraction from insurance cards. Cross-references with payer databases and updates EHR records in real-time.",
    icon: ShieldCheck,
    span: "col-span-1 lg:col-span-2",
    stat: "1.4s avg verification",
  },
  {
    title: "Multi-Agent Orchestration",
    desc: "5 specialized AI agents — Scheduling, Billing, Insurance, Communication, and Emergency — collaborate like a real hospital team.",
    icon: Brain,
    span: "col-span-1 lg:col-span-2",
    stat: "5 agents in sync",
  },
  {
    title: "Emergency Detection",
    desc: "Real-time keyword and sentiment analysis detects emergencies. Auto-escalates to staff and triggers ambulance API when needed.",
    icon: AlertTriangle,
    span: "col-span-1",
    stat: "< 2s response",
  },
  {
    title: "Predictive No-Show Prevention",
    desc: "ML models predict no-show probability using patient history, booking patterns, and contextual signals. Auto-sends targeted reminders.",
    icon: BarChart3,
    span: "col-span-1",
    stat: "34% reduction",
  },
  {
    title: "Emotion-Aware Voice AI",
    desc: "Detects stress, panic, and confusion in patient interactions. Adapts tone and urgency of responses accordingly.",
    icon: Heart,
    span: "col-span-1",
    stat: "3 emotion states",
  },
  {
    title: "Universal Integration",
    desc: "Plug-and-play API adapter works with any EHR — Epic, Cerner, Athena. Cloud or on-premise. Setup in minutes, not months.",
    icon: Network,
    span: "col-span-1",
    stat: "12ms API latency",
  },
  {
    title: "Smart Document AI",
    desc: "Patients upload prescriptions or insurance cards. AI extracts names, policy numbers, medical history via OCR — no forms needed.",
    icon: FileText,
    span: "col-span-1 lg:col-span-2",
    stat: "Zero manual entry",
  },
  {
    title: "Multilingual Voice-First",
    desc: "Supports English, Hindi, Tamil, and more. Critical for serving elderly and rural patients who prefer voice interaction.",
    icon: Globe,
    span: "col-span-1",
    stat: "10+ languages",
  },
  {
    title: "WhatsApp & Phone Integration",
    desc: "Patients book via WhatsApp messages or voice calls. The AI handles it all — no app download required.",
    icon: Phone,
    span: "col-span-1",
    stat: "2 channels",
  },
  {
    title: "AI Follow-up Care",
    desc: "Post-appointment medication reminders, recovery check-ins, and automatic follow-up booking to ensure continuity of care.",
    icon: MessageSquare,
    span: "col-span-1",
    stat: "96% adherence",
  },
  {
    title: "HIPAA-Compliant",
    desc: "End-to-end encryption, consent-based access, audit logging. Every AI action is tracked with token cost and efficiency metrics.",
    icon: Lock,
    span: "col-span-1",
    stat: "SOC 2 certified",
  },
  {
    title: "Self-Learning System",
    desc: "AI improves over time by learning patient preferences, doctor patterns, and optimal scheduling strategies.",
    icon: Bot,
    span: "col-span-1",
    stat: "Adaptive AI",
  },
  {
    title: "Personalized Experience",
    desc: '"You usually prefer Dr. Ravi in the morning — should I book that?" Netflix-style personalization for healthcare.',
    icon: Zap,
    span: "col-span-1",
    stat: "Per-patient profiles",
  },
  {
    title: "Revenue Optimization",
    desc: "AI identifies billing gaps, optimizes overbooking, and recovers revenue through intelligent follow-ups and gap-filling.",
    icon: TrendingUp,
    span: "col-span-1",
    stat: "↑ 22% revenue",
  },
];

const FeaturesPage = () => {
  return (
    <div className="space-y-6">
      <ScrollReveal>
        <div className="max-w-2xl">
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">The Agentic Ecosystem</h1>
          <p className="text-sm text-muted-foreground mt-2">
            Not a chatbot. A digital employee. Every feature below runs autonomously — no human intervention required.
          </p>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {features.map((feature, i) => (
          <ScrollReveal key={feature.title} delay={i * 0.03} className={feature.span}>
            <div className="bento-card h-full group cursor-default">
              <div className="flex items-start justify-between mb-3">
                <div className="w-9 h-9 rounded-md bg-primary/10 flex items-center justify-center text-primary">
                  <feature.icon className="w-4.5 h-4.5" />
                </div>
                <span className="text-[10px] font-mono text-muted-foreground bg-accent px-2 py-1 rounded">
                  {feature.stat}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-foreground mb-1.5">{feature.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{feature.desc}</p>
              <div className="mt-3 flex items-center gap-1 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-xs font-medium">Learn more</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
};

export default FeaturesPage;
