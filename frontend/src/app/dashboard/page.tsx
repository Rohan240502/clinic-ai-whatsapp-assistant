"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Home, Calendar, Users, Stethoscope, FileText, MessageSquare, 
  BarChart2, Settings, LogOut, Search, Bell, Plus, Filter,
  Clock, CheckCircle, XCircle, ChevronRight, Activity, Send, MoreVertical,
  Phone, UserPlus, User
} from 'lucide-react';
import Link from 'next/link';

// --- DUMMY DATA ---
const appointments = [
  { id: "APT-001", patient: "Priya Patel", doctor: "Dr. Vikram Sharma", date: "Today", time: "10:30 AM", status: "booked" },
  { id: "APT-002", patient: "Rahul Desai", doctor: "Dr. Sneha Patil", date: "Today", time: "11:15 AM", status: "completed" },
  { id: "APT-003", patient: "Anita Kapoor", doctor: "Dr. A C Chawla", date: "Today", time: "12:00 PM", status: "cancelled" },
  { id: "APT-004", patient: "Sanjay Gupta", doctor: "Dr. Riya Sen", date: "Tomorrow", time: "09:00 AM", status: "booked" },
];

const patientsList = [
  { id: "P-001", name: "Priya Patel", phone: "+91 9876543210", age: 32, lastVisit: "12 May 2026", nextAppt: "Today 10:30 AM" },
  { id: "P-002", name: "Rahul Desai", phone: "+91 9876543211", age: 28, lastVisit: "10 Apr 2026", nextAppt: "-" },
  { id: "P-003", name: "Anita Kapoor", phone: "+91 9876543212", age: 45, lastVisit: "01 May 2026", nextAppt: "15 May 2026" },
  { id: "P-004", name: "Sanjay Gupta", phone: "+91 9876543213", age: 50, lastVisit: "-", nextAppt: "Tomorrow 09:00 AM" },
];

const doctorsList = [
  { id: "D-001", name: "Dr. Vikram Sharma", specialty: "Chief Dermatologist", fee: "₹2000", timings: "10:00 AM - 6:00 PM", status: "Active Today" },
  { id: "D-002", name: "Dr. Sneha Patil", specialty: "Cosmetic Dermatologist", fee: "₹1000", timings: "2:00 PM - 8:00 PM", status: "Active Today" },
  { id: "D-003", name: "Dr. A C Chawla", specialty: "Dermatologist", fee: "₹1500", timings: "10:00 AM - 2:00 PM", status: "On Leave" },
  { id: "D-004", name: "Dr. Riya Sen", specialty: "Clinical Dermatologist", fee: "₹1200", timings: "9:00 AM - 1:00 PM", status: "Active Today" },
];

const chatInbox = [
  { id: "C-001", patient: "Sanjay Gupta", lastMsg: "Can I prepone my appointment?", time: "10:02 AM", unread: 1, tag: "booking" },
  { id: "C-002", patient: "Priya Patel", lastMsg: "Image: BloodReport.pdf", time: "09:45 AM", unread: 2, tag: "report" },
  { id: "C-003", patient: "Rahul Desai", lastMsg: "Thank you doctor, the rash is gone.", time: "Yesterday", unread: 0, tag: "follow-up" },
  { id: "C-004", patient: "Anita Kapoor", lastMsg: "It is paining severely.", time: "Yesterday", unread: 0, tag: "urgent" },
];

const reportsList = [
  { id: "R-001", patient: "Priya Patel", date: "Today, 09:45 AM", status: "pending review" },
  { id: "R-002", patient: "Rahul Desai", date: "Yesterday, 14:20 PM", status: "reviewed" },
  { id: "R-003", patient: "Anita Kapoor", date: "12 May 2026", status: "completed" },
];

export default function StaffDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [activeChat, setActiveChat] = useState(chatInbox[0].id);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const auth = localStorage.getItem('clinic_auth');
    if (auth === 'true') {
      setIsAuthenticated(true);
    } else {
      router.push('/login');
    }
  }, [router]);

  if (!isAuthenticated) {
    return <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center">
      <div className="animate-pulse flex flex-col items-center">
        <Stethoscope className="w-12 h-12 text-[#FF2D55] mb-4 opacity-50" />
        <p className="text-gray-400 font-medium">Verifying access...</p>
      </div>
    </div>;
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'patients', label: 'Patients', icon: Users },
    { id: 'doctors', label: 'Doctors', icon: Stethoscope },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'chats', label: 'Chats', icon: MessageSquare, badge: '3' },
    { id: 'analytics', label: 'Analytics', icon: BarChart2 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            {/* Overview Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: "Today's Appointments", value: "24", icon: Calendar, color: "text-blue-600", bg: "bg-blue-50" },
                { label: "Pending Reports", value: "8", icon: FileText, color: "text-amber-600", bg: "bg-amber-50" },
                { label: "Unread Chats", value: "12", icon: MessageSquare, color: "text-[#FF2D55]", bg: "bg-[#FFF5F7]" },
                { label: "Doctors Active Today", value: "5", icon: Stethoscope, color: "text-emerald-600", bg: "bg-emerald-50" },
              ].map((stat, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center space-x-4">
                  <div className={`p-4 rounded-xl ${stat.bg}`}>
                    <stat.icon className={`w-8 h-8 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Quick Actions */}
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
                <div className="grid grid-cols-2 gap-4">
                  <button className="flex flex-col items-center justify-center p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors text-[#FF2D55]">
                    <Calendar className="w-6 h-6 mb-2" />
                    <span className="text-sm font-semibold text-gray-700">Add Appt</span>
                  </button>
                  <button className="flex flex-col items-center justify-center p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors text-[#FF2D55]">
                    <UserPlus className="w-6 h-6 mb-2" />
                    <span className="text-sm font-semibold text-gray-700">Add Doctor</span>
                  </button>
                  <button className="flex flex-col items-center justify-center p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors text-[#FF2D55]">
                    <Clock className="w-6 h-6 mb-2" />
                    <span className="text-sm font-semibold text-gray-700">Create Slot</span>
                  </button>
                  <button className="flex flex-col items-center justify-center p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors text-[#FF2D55]">
                    <Bell className="w-6 h-6 mb-2" />
                    <span className="text-sm font-semibold text-gray-700">Send Reminder</span>
                  </button>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm lg:col-span-2">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold text-gray-900">Recent Activity Feed</h3>
                  <button className="text-sm text-[#FF2D55] font-medium hover:underline">View All</button>
                </div>
                <div className="space-y-4">
                  {[
                    { title: "New booking via WhatsApp", desc: "Sanjay Gupta booked for Tomorrow 09:00 AM", time: "2m ago", icon: Calendar, color: "text-blue-500", bg: "bg-blue-50" },
                    { title: "Report uploaded", desc: "Priya Patel uploaded BloodReport.pdf", time: "15m ago", icon: FileText, color: "text-amber-500", bg: "bg-amber-50" },
                    { title: "Appointment cancelled", desc: "Anita Kapoor cancelled appt for Today 12:00 PM", time: "1h ago", icon: XCircle, color: "text-rose-500", bg: "bg-rose-50" },
                    { title: "Follow-up reminder sent", desc: "Sent automated WhatsApp reminder to Rahul Desai", time: "2h ago", icon: Bell, color: "text-emerald-500", bg: "bg-emerald-50" },
                  ].map((act, i) => (
                    <div key={i} className="flex items-start p-3 hover:bg-gray-50 rounded-xl transition-colors">
                      <div className={`p-2 rounded-lg ${act.bg} mr-4 shrink-0`}>
                        <act.icon className={`w-5 h-5 ${act.color}`} />
                      </div>
                      <div className="flex-grow">
                        <p className="text-sm font-bold text-gray-900">{act.title}</p>
                        <p className="text-sm text-gray-500">{act.desc}</p>
                      </div>
                      <span className="text-xs text-gray-400 font-medium shrink-0">{act.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'appointments':
        return (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
              <h2 className="text-xl font-bold text-gray-900">Appointments</h2>
              <div className="flex space-x-3">
                <button className="flex items-center px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100">
                  <Filter className="w-4 h-4 mr-2" /> Filters
                </button>
                <button className="flex items-center px-4 py-2 bg-[#FF2D55] text-white rounded-lg text-sm font-bold hover:bg-[#E11D48] transition-colors shadow-md shadow-[#FF2D55]/20">
                  <Plus className="w-4 h-4 mr-2" /> Add Appointment
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-500 text-sm border-b border-gray-100">
                    <th className="p-4 font-semibold">Patient Name</th>
                    <th className="p-4 font-semibold">Doctor</th>
                    <th className="p-4 font-semibold">Date</th>
                    <th className="p-4 font-semibold">Time</th>
                    <th className="p-4 font-semibold">Status</th>
                    <th className="p-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {appointments.map(apt => (
                    <tr key={apt.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="p-4 font-medium text-gray-900">{apt.patient}</td>
                      <td className="p-4 text-gray-600">{apt.doctor}</td>
                      <td className="p-4 text-gray-600">{apt.date}</td>
                      <td className="p-4 text-gray-900 font-medium">{apt.time}</td>
                      <td className="p-4">
                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold ${
                          apt.status === 'booked' ? 'bg-blue-50 text-blue-600' :
                          apt.status === 'completed' ? 'bg-emerald-50 text-emerald-600' :
                          'bg-rose-50 text-rose-600'
                        }`}>
                          {apt.status.toUpperCase()}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button className="text-gray-400 hover:text-gray-900"><MoreVertical className="w-5 h-5" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'patients':
        return (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
             <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
              <h2 className="text-xl font-bold text-gray-900">Patient Database</h2>
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" placeholder="Search name or phone..." className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm w-64 focus:outline-none focus:ring-2 focus:ring-[#FF2D55]/20 focus:border-[#FF2D55]" />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-500 text-sm border-b border-gray-100">
                    <th className="p-4 font-semibold">Patient ID</th>
                    <th className="p-4 font-semibold">Patient Name</th>
                    <th className="p-4 font-semibold">Phone</th>
                    <th className="p-4 font-semibold">Age</th>
                    <th className="p-4 font-semibold">Last Visit</th>
                    <th className="p-4 font-semibold">Next Appt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {patientsList.map(p => (
                    <tr key={p.id} className="hover:bg-gray-50/50 transition-colors cursor-pointer">
                      <td className="p-4 text-gray-500 font-mono text-sm">{p.id}</td>
                      <td className="p-4 font-bold text-gray-900">{p.name}</td>
                      <td className="p-4 text-gray-600">{p.phone}</td>
                      <td className="p-4 text-gray-600">{p.age}</td>
                      <td className="p-4 text-gray-600">{p.lastVisit}</td>
                      <td className="p-4 font-medium text-[#FF2D55]">{p.nextAppt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'doctors':
        return (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
              <h2 className="text-xl font-bold text-gray-900">Doctor Management</h2>
              <button className="flex items-center px-4 py-2 bg-[#FF2D55] text-white rounded-lg text-sm font-bold hover:bg-[#E11D48] transition-colors shadow-md shadow-[#FF2D55]/20">
                <Plus className="w-4 h-4 mr-2" /> Add Doctor
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-500 text-sm border-b border-gray-100">
                    <th className="p-4 font-semibold">Doctor Name</th>
                    <th className="p-4 font-semibold">Specialty</th>
                    <th className="p-4 font-semibold">Fee</th>
                    <th className="p-4 font-semibold">Timings</th>
                    <th className="p-4 font-semibold">Status</th>
                    <th className="p-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {doctorsList.map(d => (
                    <tr key={d.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="p-4 font-bold text-gray-900 flex items-center">
                         <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center mr-3">
                           <User className="w-4 h-4 text-gray-400"/>
                         </div>
                         {d.name}
                      </td>
                      <td className="p-4 text-gray-600">{d.specialty}</td>
                      <td className="p-4 font-medium text-gray-900">{d.fee}</td>
                      <td className="p-4 text-gray-600">{d.timings}</td>
                      <td className="p-4">
                         <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold ${
                          d.status === 'Active Today' ? 'bg-emerald-50 text-emerald-600' : 'bg-gray-100 text-gray-600'
                        }`}>
                          {d.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button className="text-[#FF2D55] text-sm font-medium hover:underline">Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'chats':
        return (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm flex overflow-hidden h-[600px]">
             {/* Chat List */}
             <div className="w-1/3 border-r border-gray-100 flex flex-col">
               <div className="p-4 border-b border-gray-100">
                 <h2 className="text-lg font-bold text-gray-900 mb-4">WhatsApp Inbox</h2>
                 <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="text" placeholder="Search chats..." className="pl-9 pr-4 py-2 w-full bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#FF2D55]/20 focus:border-[#FF2D55]" />
                 </div>
               </div>
               <div className="overflow-y-auto flex-1">
                 {chatInbox.map(chat => (
                   <div 
                     key={chat.id} 
                     onClick={() => setActiveChat(chat.id)}
                     className={`p-4 border-b border-gray-50 cursor-pointer transition-colors ${activeChat === chat.id ? 'bg-[#FFF5F7]' : 'hover:bg-gray-50'}`}
                   >
                     <div className="flex justify-between items-start mb-1">
                       <h4 className="font-bold text-gray-900">{chat.patient}</h4>
                       <span className="text-xs text-gray-500">{chat.time}</span>
                     </div>
                     <div className="flex justify-between items-center mt-2">
                       <p className="text-sm text-gray-600 truncate mr-2">{chat.lastMsg}</p>
                       {chat.unread > 0 && (
                         <span className="shrink-0 bg-[#FF2D55] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                           {chat.unread}
                         </span>
                       )}
                     </div>
                     <div className="mt-2">
                       <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded-md ${
                         chat.tag === 'urgent' ? 'bg-rose-100 text-rose-600' :
                         chat.tag === 'report' ? 'bg-amber-100 text-amber-600' :
                         'bg-gray-100 text-gray-600'
                       }`}>
                         {chat.tag}
                       </span>
                     </div>
                   </div>
                 ))}
               </div>
             </div>
             {/* Chat Window */}
             <div className="w-2/3 flex flex-col bg-gray-50/50">
                <div className="p-4 bg-white border-b border-gray-100 flex justify-between items-center">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mr-3">
                      <User className="w-5 h-5 text-gray-400" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">{chatInbox.find(c => c.id === activeChat)?.patient || "Select a chat"}</h3>
                      <p className="text-xs text-emerald-500 font-medium">Online via WhatsApp</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600"><Phone className="w-4 h-4" /></button>
                    <button className="px-4 py-2 bg-[#FF2D55] text-white rounded-lg text-sm font-bold shadow-sm shadow-[#FF2D55]/20 hover:bg-[#E11D48] transition-colors">
                      Human Takeover
                    </button>
                  </div>
                </div>
                
                <div className="flex-1 p-6 overflow-y-auto space-y-4">
                   <div className="flex justify-center"><span className="text-xs font-medium text-gray-400 bg-white px-3 py-1 rounded-full border border-gray-100">Today</span></div>
                   <div className="flex justify-end">
                     <div className="bg-[#FFF5F7] border border-[#FBCFE8] text-gray-900 p-3 rounded-2xl rounded-tr-none max-w-md shadow-sm">
                       <p className="text-sm">Hi, how can the clinic assist you today?</p>
                       <p className="text-[10px] text-gray-400 text-right mt-1">AI Bot • 10:00 AM</p>
                     </div>
                   </div>
                   <div className="flex justify-start">
                     <div className="bg-white border border-gray-200 text-gray-900 p-3 rounded-2xl rounded-tl-none max-w-md shadow-sm">
                       <p className="text-sm">{chatInbox.find(c => c.id === activeChat)?.lastMsg}</p>
                       <p className="text-[10px] text-gray-400 mt-1">10:02 AM</p>
                     </div>
                   </div>
                </div>

                <div className="p-4 bg-white border-t border-gray-100">
                  <div className="flex items-center space-x-2">
                    <button className="p-2 text-gray-400 hover:text-gray-600"><Plus className="w-5 h-5" /></button>
                    <input type="text" placeholder="Type a message to send to WhatsApp..." className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF2D55]/20 focus:border-[#FF2D55] transition-all" />
                    <button className="p-3 bg-gradient-to-r from-[#FF2D55] to-[#FF7A59] text-white rounded-xl shadow-md hover:opacity-90 transition-all">
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>
             </div>
          </div>
        );

      case 'reports':
        return (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
             <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
              <h2 className="text-xl font-bold text-gray-900">Uploaded Reports Queue</h2>
              <button className="flex items-center px-4 py-2 bg-[#FF2D55] text-white rounded-lg text-sm font-bold hover:bg-[#E11D48] transition-colors shadow-md shadow-[#FF2D55]/20">
                Upload New
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-500 text-sm border-b border-gray-100">
                    <th className="p-4 font-semibold">Report ID</th>
                    <th className="p-4 font-semibold">Patient Name</th>
                    <th className="p-4 font-semibold">Upload Date</th>
                    <th className="p-4 font-semibold">Status</th>
                    <th className="p-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {reportsList.map(r => (
                    <tr key={r.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="p-4 text-gray-500 font-mono text-sm">{r.id}</td>
                      <td className="p-4 font-bold text-gray-900 flex items-center">
                        <FileText className="w-4 h-4 text-gray-400 mr-2" /> {r.patient}
                      </td>
                      <td className="p-4 text-gray-600">{r.date}</td>
                      <td className="p-4">
                        <span className={`inline-flex px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider ${
                          r.status === 'pending review' ? 'bg-amber-100 text-amber-700' :
                          r.status === 'reviewed' ? 'bg-blue-100 text-blue-700' :
                          'bg-emerald-100 text-emerald-700'
                        }`}>
                          {r.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <button className="text-[#FF2D55] text-sm font-medium hover:underline">Open Report</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'analytics':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { label: "Bookings Today", value: "24", sub: "+12% vs yesterday" },
                { label: "Conversion Rate", value: "68%", sub: "from WhatsApp leads" },
                { label: "No-Show Rate", value: "2.1%", sub: "-0.5% vs last week" },
                { label: "Report Uploads", value: "15", sub: "processed by AI" },
                { label: "Top Doctor", value: "Dr. Sharma", sub: "12 bookings" },
                { label: "Top Traffic Source", value: "Instagram", sub: "45% of leads" },
              ].map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                   <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
                   <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
                   <p className="text-xs text-[#FF2D55] mt-1 font-medium">{stat.sub}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm max-w-3xl">
             <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Clinic Settings</h2>
            </div>
            <div className="p-6 space-y-8">
              <div>
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Clinic Profile</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Clinic Name</label>
                    <input type="text" defaultValue="SkinCare Mumbai" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-[#FF2D55] focus:border-[#FF2D55]" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Business Number</label>
                    <input type="text" defaultValue="+91 9967569967" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-[#FF2D55] focus:border-[#FF2D55]" />
                  </div>
                </div>
              </div>
              <hr className="border-gray-100"/>
              <div>
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">WhatsApp Integration</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-gray-900">AI Bot Auto-Reply</p>
                      <p className="text-xs text-gray-500">Automatically handle initial patient queries.</p>
                    </div>
                    <div className="w-10 h-6 bg-[#FF2D55] rounded-full relative cursor-pointer shadow-inner">
                      <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1 shadow-sm"></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-gray-900">Automated Reminders</p>
                      <p className="text-xs text-gray-500">Send WhatsApp reminders 24h before appt.</p>
                    </div>
                    <div className="w-10 h-6 bg-[#FF2D55] rounded-full relative cursor-pointer shadow-inner">
                      <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1 shadow-sm"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 bg-gray-50 rounded-b-2xl flex justify-end">
               <button className="px-6 py-2 bg-[#FF2D55] text-white rounded-lg text-sm font-bold hover:bg-[#E11D48] transition-colors shadow-md shadow-[#FF2D55]/20">
                  Save Changes
               </button>
            </div>
          </div>
        );

      default:
        return (
          <div className="flex items-center justify-center h-96 bg-white rounded-2xl border border-gray-100 border-dashed">
             <p className="text-gray-400 font-medium flex items-center"><Clock className="w-5 h-5 mr-2" /> This section is under construction for Phase 2.</p>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F9FAFB] font-sans text-gray-900 selection:bg-[#FFCCD5]">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-[#111827] flex flex-col h-screen sticky top-0 border-r border-gray-800 shrink-0">
        <div className="p-6 border-b border-gray-800">
          <Link href="/" className="flex items-center space-x-2">
            <div className="p-1.5 bg-gradient-to-r from-[#FF2D55] to-[#FF7A59] rounded-lg">
              <Stethoscope className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">Clinic OS</span>
          </Link>
        </div>
        
        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4 px-2">Main Menu</p>
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-gradient-to-r from-[#FF2D55]/20 to-transparent text-[#FF2D55] font-bold' 
                    : 'text-gray-400 hover:bg-gray-800 hover:text-white font-medium'
                }`}
              >
                <div className="flex items-center">
                  <item.icon className={`w-5 h-5 mr-3 ${isActive ? 'text-[#FF2D55]' : 'text-gray-500'}`} />
                  {item.label}
                </div>
                {item.badge && (
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${isActive ? 'bg-[#FF2D55] text-white' : 'bg-gray-800 text-gray-300'}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            )
          })}
        </div>
        
        <div className="p-4 border-t border-gray-800">
          <button 
            onClick={() => {
              localStorage.removeItem('clinic_auth');
              router.push('/login');
            }}
            className="flex items-center px-3 py-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-xl w-full transition-colors font-medium"
          >
            <LogOut className="w-5 h-5 mr-3" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-10 shadow-sm">
          <div className="relative w-96 hidden md:block">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search patients, appointments, reports..." 
              className="w-full bg-gray-50 border border-gray-200 pl-10 pr-4 py-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#FF2D55]/20 focus:border-[#FF2D55] transition-all"
            />
          </div>
          
          <div className="flex items-center space-x-6 ml-auto">
            <button className="relative text-gray-400 hover:text-gray-600 transition-colors">
              <Bell className="w-6 h-6" />
              <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-[#FF2D55] border-2 border-white rounded-full"></span>
            </button>
            <div className="h-8 w-px bg-gray-200"></div>
            <div className="flex items-center cursor-pointer group">
              <div className="text-right mr-3 hidden sm:block">
                <p className="text-sm font-bold text-gray-900 group-hover:text-[#FF2D55] transition-colors">Front Desk</p>
                <p className="text-xs text-gray-500 font-medium">SkinCare Mumbai</p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-tr from-gray-100 to-gray-200 border border-gray-200 rounded-full flex items-center justify-center shrink-0">
                <Users className="w-5 h-5 text-gray-500" />
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content Container */}
        <div className="p-8 max-w-[1600px] mx-auto w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="mb-8">
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              {navItems.find(i => i.id === activeTab)?.label}
            </h1>
            <p className="text-gray-500 mt-1 font-medium">Manage your clinic operations efficiently.</p>
          </div>
          
          {renderContent()}
          
        </div>
      </main>
    </div>
  );
}
