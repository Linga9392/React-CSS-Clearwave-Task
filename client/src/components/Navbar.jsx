import React from 'react';
import './Navbar.css';
import { BarChart, Bar, ResponsiveContainer } from 'recharts';
import { CheckCircle, Shield, Activity, Users, Play, MoveRight } from 'lucide-react';

const performanceData = [
  { name: 'W1', value: 30 },
  { name: 'W2', value: 45 },
  { name: 'W3', value: 25 },
  { name: 'W4', value: 60 },
  { name: 'W5', value: 85 },
];

export default function Navbar() {
  return (
    <div className="page-wrapper">

      {/* 1. HEADER / NAVIGATION */}
      <header className="navbar">
        <div className="nav-container">
          <div className="logo">
            <span>clearwave</span>
          </div>
          <nav className="nav-links">
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#reviews">Reviews</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="nav-buttons">
            <button className="btn-login">Sign in</button>
            <button className="btn-signup">Start Free Trial</button>
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section className="hero">
        <div className="hero-left">
          <div className="badge">
            <span className="dot"></span>
            Rated #1 Productivity SaaS of 2026
          </div>

          <h1>
            Your workflow, <br />
            <span>finally clear.</span>
          </h1>

          <p>
            Clearwave unifies your team's projects, data, and communication into one calm, focused surface. Less noise, more done.
          </p>

          <div className="hero-btns">
            <button className="btn-dark">
              <span>Start Free — No Card</span>
              <MoveRight className="icon" />
            </button>
            <button className="btn-white">
              <Play className="icon" />
              <span>See it in action</span>
            </button>
          </div>

          <div className="trust-badges">
            <span><Shield /> SOC 2 Certified</span>
            <span><Activity /> 99.9% Uptime SLA</span>
            <span><Users /> 50k+ Teams</span>
          </div>
        </div>

        <div className="hero-right">
          <div className="chart-card">
            <div className="card-dots"><span></span><span></span><span></span></div>
            <div className="chart-header">
              <div>
                <h4>Team Performance</h4>
                <p>Output metrics overview</p>
              </div>
              <span className="up-badge">↑ 34% <small>this week</small></span>
            </div>
            <div className="chart-box">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceData}>
                  <Bar dataKey="value" fill="#0d9488" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="stats">
              <div><p>Task Rate</p><b>94%</b><small>+12%</small></div>
              <div><p>Active Users</p><b>2.4k</b><small>+8%</small></div>
              <div><p>Saved / week</p><b>18h</b><small>+24%</small></div>
            </div>
            <div className="toast">
              <CheckCircle />
              <div>
                <p className="toast-title">New integration</p>
                <p className="toast-sub">Slack connected · just now</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LOGO TICKER ROW */}
      <section className="logo-ticker">
        <p>Trusted by forward-thinking teams at</p>
        <div className="logos">
          <span>❖ Nexaflow</span>
          <span>⏳ Meridian</span>
          <span>▲ Vanta Labs</span>
          <span>■ Pulsar HQ</span>
          <span>👤 Arclight</span>
          <span>💼 Korova Co.</span>
        </div>
      </section>
    </div>
  );
}