import ScrollReveal from "@/components/ScrollReveal";
import { Settings, Key, User, Bell, Shield, Save, CheckCircle2, Lock, Eye, EyeOff, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { toast } from "sonner";

type Tab = 'profile' | 'security' | 'notifications' | 'api_keys';

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const [showPassword, setShowPassword] = useState(false);
  const [userProfile, setUserProfile] = useState({
    name: "MediDeskAI General Practice",
    email: "admin@medideskai.com"
  });

  useEffect(() => {
    try {
      const authData = localStorage.getItem("vitalis-auth");
      if (authData) {
        const parsed = JSON.parse(authData);
        setUserProfile({
          name: parsed.displayName || "MediDeskAI User",
          email: parsed.email || "user@medideskai.com"
        });
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleSave = () => {
    toast.success("Settings saved successfully.");
  };

  const renderContent = () => {
    switch(activeTab) {
      case 'profile':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* General Profile */}
            <div className="vitalis-surface rounded-lg p-6 border border-border">
              <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Settings className="w-5 h-5 text-primary" /> General Profile
              </h2>
              
              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-foreground">User Name / Clinic Name</label>
                    <input 
                      type="text" 
                      value={userProfile.name} 
                      onChange={(e) => setUserProfile({...userProfile, name: e.target.value})}
                      className="w-full bg-accent/30 border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary/50" 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-foreground">Contact Email</label>
                    <input 
                      type="email" 
                      value={userProfile.email} 
                      onChange={(e) => setUserProfile({...userProfile, email: e.target.value})}
                      className="w-full bg-accent/30 border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary/50" 
                    />
                  </div>
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-foreground">Timezone</label>
                  <select className="w-full bg-accent/30 border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary/50">
                    <option>Pacific Time (US & Canada)</option>
                    <option>Eastern Time (US & Canada)</option>
                    <option>UTC</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <Button variant="ghost">Cancel</Button>
              <Button onClick={handleSave} className="flex items-center gap-2"><Save className="w-4 h-4" /> Save Changes</Button>
            </div>
          </div>
        );
      
      case 'security':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="vitalis-surface rounded-lg p-6 border border-border">
              <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" /> Password & Authentication
              </h2>
              
              <div className="space-y-5">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-foreground">Current Password</label>
                  <div className="relative">
                    <input type={showPassword ? "text" : "password"} className="w-full bg-accent/30 border border-border rounded-md px-3 py-2 pr-10 text-sm focus:outline-none focus:border-primary/50" />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-foreground">New Password</label>
                    <input type={showPassword ? "text" : "password"} className="w-full bg-accent/30 border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary/50" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-foreground">Confirm New Password</label>
                    <input type={showPassword ? "text" : "password"} className="w-full bg-accent/30 border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary/50" />
                  </div>
                </div>

                <div className="pt-4 border-t border-border flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-foreground flex items-center gap-2">
                      <Smartphone className="w-4 h-4" /> Two-Factor Authentication (2FA)
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">Add an extra layer of security to your account.</p>
                  </div>
                  <Button variant="outline" size="sm">Enable App Authenticator</Button>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <Button onClick={handleSave} className="flex items-center gap-2"><Save className="w-4 h-4" /> Update Security Settings</Button>
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="vitalis-surface rounded-lg p-6 border border-border">
              <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Bell className="w-5 h-5 text-primary" /> Notification Preferences
              </h2>
              <p className="text-sm text-muted-foreground mb-6">Control when and how you receive alerts from your AI Agents.</p>

              <div className="space-y-4">
                {[
                  { title: "Critical Medical Alerts", desc: "Triage agent flags a high priority patient.", email: true, push: true, sms: true },
                  { title: "Appointment Confirmations", desc: "Scheduling agent securely books a new slot.", email: true, push: false, sms: false },
                  { title: "Billing Discrepancies", desc: "Agent detects mismatch in insurance records.", email: true, push: true, sms: false },
                  { title: "Daily Summary Digest", desc: "Overview of all multi-agent operations.", email: true, push: false, sms: false },
                ].map((notif, i) => (
                  <div key={i} className="flex items-start justify-between py-3 border-b border-border/50 last:border-0 last:pb-0">
                    <div className="pr-4">
                      <h4 className="text-sm font-medium text-foreground">{notif.title}</h4>
                      <p className="text-xs text-muted-foreground leading-snug mt-1">{notif.desc}</p>
                    </div>
                    <div className="flex gap-4 items-center pl-4 shrink-0">
                      <label className="flex items-center gap-1.5 text-xs text-muted-foreground cursor-pointer">
                        <input type="checkbox" defaultChecked={notif.email} className="accent-primary" /> Email
                      </label>
                      <label className="flex flex-col sm:flex-row items-center gap-1.5 text-xs text-muted-foreground cursor-pointer">
                        <input type="checkbox" defaultChecked={notif.push} className="accent-primary" /> App
                      </label>
                      <label className="flex items-center gap-1.5 text-xs text-muted-foreground cursor-pointer">
                        <input type="checkbox" defaultChecked={notif.sms} className="accent-primary" /> SMS
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <Button variant="ghost">Cancel</Button>
              <Button onClick={handleSave} className="flex items-center gap-2"><Save className="w-4 h-4" /> Save Preferences</Button>
            </div>
          </div>
        );

      case 'api_keys':
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* API Integrations */}
            <div className="vitalis-surface rounded-lg p-6 border border-border">
              <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Key className="w-5 h-5 text-primary" /> Core API Configurations
              </h2>
              <p className="text-sm text-muted-foreground mb-4">Under-the-hood integrations required for AI communications.</p>
              
              <div className="space-y-5">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-foreground flex justify-between">
                    VAPI Public Key <span className="text-status-green flex items-center gap-1 text-xs"><CheckCircle2 className="w-3 h-3" /> Connected</span>
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/50" />
                    <input type="password" value="8fd41cd5-5951-44e5-aa5a-f6f4a670c97c" readOnly className="w-full bg-accent/50 border border-status-green/30 text-muted-foreground rounded-md pl-9 pr-3 py-2 text-sm cursor-not-allowed select-none" />
                  </div>
                  <p className="text-[10px] text-muted-foreground pt-1">Used for voice synthesis and multi-agent calling.</p>
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-foreground flex justify-between">
                    OpenAI API Key <span className="text-yellow-500 text-xs">Missing</span>
                  </label>
                  <input type="password" placeholder="sk-proj-..." className="w-full bg-accent/30 border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary/50" />
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-foreground flex justify-between">
                    Neon Postgres URL <span className="text-status-green flex items-center gap-1 text-xs"><CheckCircle2 className="w-3 h-3" /> Connected</span>
                  </label>
                  <input type="password" value="postgresql://neondb_owner:**********" readOnly className="w-full bg-accent/30 border border-border rounded-md px-3 py-2 text-sm opacity-50 cursor-not-allowed" />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <Button onClick={handleSave} className="flex items-center gap-2"><Save className="w-4 h-4" /> Apply Keys</Button>
            </div>
          </div>
        );
    }
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <ScrollReveal>
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Settings configuration</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage your clinic profile, integrations, and preferences.</p>
        </div>
      </ScrollReveal>

      <div className="grid lg:grid-cols-4 gap-6">
        <ScrollReveal delay={0.05} className="lg:col-span-1">
          <div className="space-y-1">
            <Button 
              onClick={() => setActiveTab('profile')}
              variant={activeTab === 'profile' ? "secondary" : "ghost"} 
              className={`w-full justify-start font-normal ${activeTab !== 'profile' && 'text-muted-foreground'}`}
            >
              <User className="w-4 h-4 mr-2" /> Profile
            </Button>
            <Button 
              onClick={() => setActiveTab('security')}
              variant={activeTab === 'security' ? "secondary" : "ghost"} 
              className={`w-full justify-start font-normal ${activeTab !== 'security' && 'text-muted-foreground'}`}
            >
              <Shield className="w-4 h-4 mr-2" /> Security
            </Button>
            <Button 
              onClick={() => setActiveTab('notifications')}
              variant={activeTab === 'notifications' ? "secondary" : "ghost"} 
              className={`w-full justify-start font-normal ${activeTab !== 'notifications' && 'text-muted-foreground'}`}
            >
              <Bell className="w-4 h-4 mr-2" /> Notifications
            </Button>
            <Button 
              onClick={() => setActiveTab('api_keys')}
              variant={activeTab === 'api_keys' ? "secondary" : "ghost"} 
              className={`w-full justify-start font-normal ${activeTab !== 'api_keys' && 'text-muted-foreground'}`}
            >
              <Key className="w-4 h-4 mr-2" /> API Keys
            </Button>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="lg:col-span-3">
          {renderContent()}
        </ScrollReveal>
      </div>
    </div>
  );
};

export default SettingsPage;
