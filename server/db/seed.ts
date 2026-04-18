import { db } from './index';
import { activityLogsTable, metricsTable, insightsTable, patientsTable } from './schema';

const activityLogData = [
  { eventTime: "10:42:18", eventDescription: "Insurance verified — BlueCross #BC-9821", agent: "Insurance", status: "done" },
  { eventTime: "10:41:55", eventDescription: "Appointment scheduled — Dr. Patel, 2:30 PM", agent: "Scheduling", status: "done" },
  { eventTime: "10:41:22", eventDescription: "Patient intake form processed — OCR complete", agent: "Document", status: "done" },
  { eventTime: "10:40:58", eventDescription: "Follow-up reminder sent — Patient #4821", agent: "Communication", status: "done" },
  { eventTime: "10:40:12", eventDescription: "No-show risk flagged — Patient #3192 (72%)", agent: "Predictive", status: "alert" },
  { eventTime: "10:39:45", eventDescription: "Billing estimate generated — $245.00", agent: "Billing", status: "done" },
  { eventTime: "10:38:30", eventDescription: "Emergency detected — chest pain keywords", agent: "Emergency", status: "urgent" },
  { eventTime: "10:37:15", eventDescription: "WhatsApp booking confirmed — Maria Santos", agent: "Communication", status: "done" },
];

const dashboardMetricsData = [
  { type: "dashboard", label: "Appointments", value: "42", subText: "↑ 18% vs yesterday", trend: "up", iconName: "Calendar" },
  { type: "dashboard", label: "Insurance Verified", value: "38", subText: "Avg 1.4s per check", trend: "neutral", iconName: "ShieldCheck" },
  { type: "dashboard", label: "Active Patients", value: "156", subText: "↑ 12 since 8 AM", trend: "up", iconName: "Users" },
  { type: "dashboard", label: "AI Efficiency", value: "99.2%", subText: "0 human interventions", trend: "up", iconName: "Brain" },
];

const adminMetricsData = [
  { type: "admin", label: "Today's Patients", value: "156", subText: "Peak: 10:15 AM", trend: "neutral", iconName: "Users" },
  { type: "admin", label: "Avg Wait Time", value: "4.2m", subText: "↓ 38% vs last month", trend: "up", iconName: "Clock" },
  { type: "admin", label: "AI Handling", value: "100%", subText: "Zero human queue", trend: "up", iconName: "Brain" },
  { type: "admin", label: "Revenue Today", value: "$18.4K", subText: "↑ 12% vs avg", trend: "up", iconName: "TrendingUp" },
];

const insightsData = [
  { type: "optimization", title: "Shift Dr. Miller's start time to 8:00 AM", description: "Patient demand peaks at 10:15 AM. Earlier start would distribute load and reduce wait times by 23%.", impact: "High" },
  { type: "revenue", title: "Add Wednesday evening slots", description: "38% of scheduling requests for Wed PM are unfulfilled. Potential revenue: $4,200/month.", impact: "High" },
  { type: "efficiency", title: "Consolidate insurance verifications", description: "Batch processing at 7 AM would reduce API calls by 40% and save $120/month in verification costs.", impact: "Medium" },
  { type: "patient", title: "Implement 2-hour reminder window", description: "Patients reminded 2 hours before show 94% attendance vs 82% for 24-hour reminders.", impact: "High" },
];

const patientsData = [
  { firstName: "Sarah", lastName: "Jenkins", dob: "1985-04-12", contact: "sarah.j@email.com", status: "waiting", triagePriority: "medium", medicalHistorySummary: "History of mild asthma. Current complaint: persistent cough." },
  { firstName: "Michael", lastName: "Chen", dob: "1972-11-03", contact: "mchen72@email.com", status: "in_consultation", triagePriority: "low", medicalHistorySummary: "Routine annual checkup. No significant medical history." },
  { firstName: "Elena", lastName: "Rodriguez", dob: "1990-08-21", contact: "elena.r@email.com", status: "waiting", triagePriority: "high", medicalHistorySummary: "Type 2 Diabetes. Current complaint: elevated blood sugar, dizziness." },
  { firstName: "James", lastName: "Wilson", dob: "1965-02-15", contact: "jwilson65@email.com", status: "scheduled", triagePriority: "critical", medicalHistorySummary: "Hypertension, previous myocardial infarction (2018). Current complaint: chest discomfort." },
  { firstName: "Aisha", lastName: "Patel", dob: "2001-09-30", contact: "apatel01@email.com", status: "discharged", triagePriority: "low", medicalHistorySummary: "Vaccination appointment completed. No adverse reactions." },
];

async function main() {
  console.log('Seeding database...');
  
  try {
    // Clear existing data (optional, but good for idempotency during development)
    await db.delete(activityLogsTable);
    console.log('Cleared activity logs.');
    await db.delete(metricsTable);
    console.log('Cleared metrics.');
    await db.delete(insightsTable);
    console.log('Cleared insights.');
    await db.delete(patientsTable);
    console.log('Cleared patients.');

    // Seed new data
    await db.insert(activityLogsTable).values(activityLogData);
    console.log(`Inserted ${activityLogData.length} activity logs.`);
    
    await db.insert(metricsTable).values([...dashboardMetricsData, ...adminMetricsData]);
    console.log(`Inserted ${dashboardMetricsData.length + adminMetricsData.length} metrics.`);
    
    await db.insert(insightsTable).values(insightsData);
    console.log(`Inserted ${insightsData.length} insights.`);
    
    await db.insert(patientsTable).values(patientsData);
    console.log(`Inserted ${patientsData.length} patients.`);

    console.log('Seeding completed successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  }
}

main().then(() => process.exit(0)).catch(() => process.exit(1));
