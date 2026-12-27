'use client';
import { useEffect, useState } from 'react';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

type Stats = {users:number;presentAttendance:number;assignments:number;announcements:number};

export default function Dashboard({token}:{token:string}) {
  const [stats,setStats] = useState<Stats|null>(null);
  const [attendance,setAttendance] = useState<any[]>([]);
  const [assignments,setAssignments] = useState<any[]>([]);
  const [announcements,setAnnouncements] = useState<any[]>([]);

  useEffect(()=> {
    const h={Authorization:`Bearer ${token}`};
    Promise.all([
      fetch(`${API}/dashboard`,{headers:h}).then(r=>r.json()),
      fetch(`${API}/attendance`,{headers:h}).then(r=>r.json()),
      fetch(`${API}/assignments`,{headers:h}).then(r=>r.json()),
      fetch(`${API}/announcements`,{headers:h}).then(r=>r.json())
    ]).then(([s,a,as,an])=>{setStats(s);setAttendance(a);setAssignments(as);setAnnouncements(an)});
  },[token]);

  return <><nav className="nav"><b>Smart Campus</b><span>Student Dashboard</span></nav>
  <main className="container">
    <h1>Campus Overview</h1>
    <div className="grid">
      <div className="card"><h3>Users</h3><h2>{stats?.users ?? '—'}</h2></div>
      <div className="card"><h3>Present Records</h3><h2>{stats?.presentAttendance ?? '—'}</h2></div>
      <div className="card"><h3>Assignments</h3><h2>{stats?.assignments ?? '—'}</h2></div>
      <div className="card"><h3>Announcements</h3><h2>{stats?.announcements ?? '—'}</h2></div>
    </div>


    
    <section className="card list"><h2>Attendance</h2>{attendance.map(x=><div key={x.id}><b>{x.subject}</b> — {x.status} — {x.attendance_date}</div>)}</section>
    <section className="card list"><h2>Assignments</h2>{assignments.map(x=><div key={x.id}><b>{x.title}</b> — {x.subject} — due {x.due_date}</div>)}</section>
    <section className="card list"><h2>Announcements</h2>{announcements.map(x=><div key={x.id}><b>{x.title}</b><p>{x.message}</p></div>)}</section>
  </main></>;
}
