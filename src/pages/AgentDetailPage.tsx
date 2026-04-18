import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Mic, PhoneOff, ArrowLeft, Loader2, FileText, Calendar } from "lucide-react";
import VapiModule from "@vapi-ai/web";
import { Button } from "@/components/ui/button";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { API_BASE } from "@/lib/api";

// Handle Vite ESM/CJS interop for the default export
const Vapi = (VapiModule as any).default || VapiModule;
const vapi = new Vapi("8fd41cd5-5951-44e5-aa5a-f6f4a670c97c");

const fetchReports = async (agentId: string) => {
  const res = await fetch(`${API_BASE}/reports?agentId=${agentId}`);
  if (!res.ok) throw new Error("Failed to fetch reports");
  return res.json();
};

const saveReport = async (data: any) => {
  const res = await fetch(`${API_BASE}/reports`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to save report");
  return res.json();
};

export default function AgentDetailPage() {
  const { agentId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [callStatus, setCallStatus] = useState<"idle" | "loading" | "active">("idle");
  const [transcript, setTranscript] = useState<{role: 'user' | 'agent', text: string}[]>([]);
  // Store the active transcript ref so the call-end event can access the latest state
  const transcriptRef = useRef(transcript);

  useEffect(() => {
    transcriptRef.current = transcript;
  }, [transcript]);

  const { data: reportsData, isLoading: isLoadingReports } = useQuery({
    queryKey: ['reports', agentId],
    queryFn: () => fetchReports(agentId as string),
    enabled: !!agentId
  });

  const mutation = useMutation({
    mutationFn: saveReport,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reports', agentId] });
      toast.success("Interaction report saved successfully.");
    }
  });

  useEffect(() => {
    vapi.on('call-start', () => {
      setCallStatus('active');
    });

    vapi.on('call-end', () => {
      setCallStatus('idle');
      // Save transcript to backend if there's any conversation
      const currentTranscript = transcriptRef.current;
      if (currentTranscript.length > 0) {
        const summary = currentTranscript.map(t => `${t.role}: ${t.text}`).join('\n');
        mutation.mutate({
          agentId,
          transcript: JSON.stringify(currentTranscript),
          summary: summary.substring(0, 500) + (summary.length > 500 ? '...' : '') // simple summary
        });
      }
    });

    vapi.on('message', (message) => {
      if (message.type === 'transcript' && message.transcriptType === 'final') {
        setTranscript(prev => [...prev, {
          role: message.role,
          text: message.transcript
        }]);
      }
    });

    vapi.on('error', (e) => {
      console.error(e);
      setCallStatus('idle');
    });

    return () => {
      vapi.removeAllListeners();
    };
  }, [agentId]);

  const handleStartCall = async () => {
    try {
      setTranscript([]); // clear previous transcript
      setCallStatus("loading");
      
      await vapi.start({
        name: `Vitalis ${agentId} Agent`,
        firstMessage: `Hello, I'm the ${agentId} agent. How can I help you?`,
        model: {
          provider: "openai",
          model: "gpt-4o",
          messages: [
            {
              role: "system",
              content: `You are a helpful assistant for exactly this role: ${agentId}. Please handle user requests efficiently and politely.`
            }
          ]
        },
        voice: {
          provider: "11labs",
          voiceId: "bIHbv24MWmeRgasZH58o" // default voice
        }
      });
      
    } catch (e) {
      console.error('Failed to start call', e);
      setCallStatus("idle");
    }
  };

  const handleEndCall = () => {
    vapi.stop();
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <Button variant="ghost" className="mb-4" onClick={() => navigate('/agents')}>
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Agents
      </Button>

      <div className="vitalis-surface p-8 rounded-xl flex flex-col md:flex-row md:items-center justify-between border border-border gap-6">
        <div>
          <h1 className="text-3xl font-bold capitalize text-foreground flex items-center gap-3">
            {agentId} Agent
            {callStatus === 'active' && <span className="relative flex h-3 w-3">
              <span className="animate-ping-dot absolute inline-flex h-full w-full rounded-full bg-status-green opacity-75"></span>
              <span className="relative inline-flex h-3 w-3 rounded-full bg-status-green"></span>
            </span>}
          </h1>
          <p className="text-muted-foreground mt-2">Interact with this specialized voice AI.</p>
        </div>

        <div className="flex flex-col gap-2 shrink-0">
          {callStatus === "idle" && (
            <Button size="lg" className="bg-primary hover:bg-primary/90" onClick={handleStartCall}>
              <Mic className="w-5 h-5 mr-2" /> Start Voice Session
            </Button>
          )}

          {callStatus === "loading" && (
            <Button size="lg" disabled variant="outline">
              <Loader2 className="w-5 h-5 mr-2 animate-spin" /> Connecting...
            </Button>
          )}

          {callStatus === "active" && (
            <Button size="lg" variant="destructive" onClick={handleEndCall}>
              <PhoneOff className="w-5 h-5 mr-2" /> End Session
            </Button>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="vitalis-surface p-6 rounded-xl border border-border flex flex-col min-h-[400px]">
          <h3 className="text-lg font-semibold mb-4 border-b border-border pb-2 flex items-center gap-2">
            <Mic className="w-4 h-4 text-primary" /> Live Transcript
          </h3>
          
          {transcript.length === 0 ? (
            <div className="flex flex-col items-center justify-center flex-1 text-muted-foreground">
              <Mic className="w-12 h-12 mb-4 opacity-20" />
              <p>Start a session to view transcript.</p>
            </div>
          ) : (
            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-4 flex-1">
              {transcript.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`p-3 rounded-lg max-w-[80%] ${
                    msg.role === 'user' 
                    ? 'bg-primary text-primary-foreground rounded-tr-none' 
                    : 'bg-accent text-foreground rounded-tl-none border border-border/50'
                  }`}>
                    <p className="text-sm">{msg.text}</p>
                  </div>
                </motion.div>
              ))}
              {callStatus === 'active' && transcript[transcript.length-1]?.role !== 'user' && (
                <div className="flex justify-start">
                   <div className="bg-accent text-foreground p-3 rounded-lg rounded-tl-none border border-border/50">
                      <span className="flex gap-1.5 items-center">
                        <span className="h-1.5 w-1.5 bg-foreground/50 rounded-full animate-bounce"></span>
                        <span className="h-1.5 w-1.5 bg-foreground/50 rounded-full animate-bounce delay-75"></span>
                        <span className="h-1.5 w-1.5 bg-foreground/50 rounded-full animate-bounce delay-150"></span>
                      </span>
                   </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="vitalis-surface p-6 rounded-xl border border-border flex flex-col min-h-[400px]">
          <h3 className="text-lg font-semibold mb-4 border-b border-border pb-2 flex items-center gap-2">
            <FileText className="w-4 h-4 text-primary" /> Past Interaction Reports
          </h3>
          
          <div className="flex-1 overflow-y-auto pr-2 space-y-4">
            {isLoadingReports ? (
              <div className="flex justify-center py-8"><Loader2 className="w-6 h-6 animate-spin text-primary" /></div>
            ) : reportsData?.reports?.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground text-sm">No past interactions for this agent.</div>
            ) : (
              reportsData?.reports?.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map((report: any) => (
                <div key={report.id} className="p-4 rounded-lg bg-accent/30 border border-border">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-mono text-muted-foreground flex items-center gap-1.5">
                      <Calendar className="w-3 h-3" />
                      {new Date(report.createdAt).toLocaleString()}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-primary/20 text-primary capitalize">
                      {report.agentId} Agent
                    </span>
                  </div>
                  <p className="text-sm text-foreground leading-relaxed line-clamp-3">
                    {report.summary}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
