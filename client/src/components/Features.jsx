import { Check, ArrowLeft, ArrowRight } from "lucide-react";
import './Features.css';
export default function Features() {
  return (
    <section className="py-20 px-6 bg-[#eaf7f6]">
      
      {/* TOP SLIDER DOTS */}
      <div className="flex justify-center items-center gap-3 mb-16">
        <button className="p-2 rounded-full bg-white shadow"><ArrowLeft size={16}/></button>
        <div className="flex gap-2">
          <span className="w-2 h-2 rounded-full bg-gray-300"></span>
          <span className="w-2 h-2 rounded-full bg-gray-300"></span>
          <span className="w-3 h-2 rounded-full bg-teal-600"></span>
          <span className="w-2 h-2 rounded-full bg-gray-300"></span>
        </div>
        <button className="p-2 rounded-full bg-white shadow"><ArrowRight size={16}/></button>
      </div>

      {/* HEADER */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="inline-block px-3 py-1 text-xs font-semibold text-teal-700 bg-teal-100 rounded-full mb-4">
          ● PLATFORM FEATURES
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
          Built for <span className="text-teal-600 italic">clarity</span> <br/> at every scale
        </h2>
        <p className="text-gray-600 mt-4">
          Every feature is designed to reduce friction and surface what matters. 
          No bloat, no configuration maze.
        </p>
      </div>

      {/* SECTION 1: LEFT TEXT, RIGHT CARD */}
      <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto mb-20">
        {/* Left */}
        <div>
          <p className="text-xs font-semibold text-teal-700 mb-2">01 — UNIFIED DASHBOARD</p>
          <h3 className="text-3xl font-bold text-gray-900 mb-4">Every metric, one calm surface</h3>
          <p className="text-gray-600 mb-6">
            Pull data from any source into a single, composable view. Share live dashboards 
            with stakeholders — no exports, no screenshots.
          </p>
          <ul className="space-y-3">
            <li className="flex items-center gap-2 text-gray-700">
              <Check size={18} className="text-teal-600"/> Drag-and-drop widget builder
            </li>
            <li className="flex items-center gap-2 text-gray-700">
              <Check size={18} className="text-teal-600"/> Real-time data sync across all sources
            </li>
            <li className="flex items-center gap-2 text-gray-700">
              <Check size={18} className="text-teal-600"/> Role-based sharing with granular permissions
            </li>
          </ul>
        </div>

        {/* Right Card */}
        <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl shadow-xl">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-white p-4 rounded-xl shadow">
              <p className="text-sm text-gray-500">Monthly Revenue</p>
              <p className="text-2xl font-bold">$84.2k</p>
              <div className="w-full h-1 bg-teal-600 rounded mt-2"></div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow">
              <p className="text-sm text-gray-500">Active Users</p>
              <p className="text-2xl font-bold">12,481</p>
              <div className="w-full h-1 bg-teal-600 rounded mt-2"></div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <p className="text-sm font-semibold mb-3">Recent Activity</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between bg-teal-50 p-2 rounded">Q3 Report synced <span className="text-xs bg-teal-100 px-2 rounded">Done</span></div>
              <div className="flex justify-between bg-teal-50 p-2 rounded">Team review pending <span className="text-xs bg-teal-100 px-2 rounded">Active</span></div>
              <div className="flex justify-between bg-teal-50 p-2 rounded">Analytics export <span className="text-xs bg-teal-100 px-2 rounded">Queued</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: LEFT CARD, RIGHT TEXT */}
      <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto mb-20">
        {/* Left Card */}
        <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl shadow-xl order-2 md:order-1">
          <div className="bg-white p-4 rounded-xl shadow mb-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between bg-teal-50 p-2 rounded">Weekly digest → Slack <span className="text-xs bg-green-100 px-2 rounded">Running</span></div>
              <div className="flex justify-between bg-teal-50 p-2 rounded">Lead scored → Notify sales <span className="text-xs bg-green-100 px-2 rounded">Running</span></div>
              <div className="flex justify-between bg-teal-50 p-2 rounded">Invoice due → Alert CFO <span className="text-xs bg-yellow-100 px-2 rounded">Active</span></div>
              <div className="flex justify-between bg-teal-50 p-2 rounded">Report sync → Drive <span className="text-xs bg-gray-200 px-2 rounded">Paused</span></div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-xl shadow">
              <p className="text-sm text-gray-500">Hours Saved This Month</p>
              <p className="text-2xl font-bold">148h</p>
              <div className="w-full h-1 bg-teal-600 rounded mt-2"></div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow">
              <p className="text-sm text-gray-500">Flows</p>
              <p className="text-2xl font-bold">24</p>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="order-1 md:order-2">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">Routines that run <br/> <span className="italic">themselves</span></h3>
          <p className="text-gray-600 mb-6">
            Build automation flows with natural language. Clearwave understands your intent 
            and suggests the next step — no flowchart diagrams needed.
          </p>
          <ul className="space-y-3">
            <li className="flex items-center gap-2 text-gray-700">
              <Check size={18} className="text-teal-600"/> Natural language automation builder
            </li>
            <li className="flex items-center gap-2 text-gray-700">
              <Check size={18} className="text-teal-600"/> 500+ pre-built trigger templates
            </li>
            <li className="flex items-center gap-2 text-gray-700">
              <Check size={18} className="text-teal-600"/> Full audit trail for every action
            </li>
          </ul>
        </div>
      </div>

      {/* SECTION 3: START */}
      <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
        <div>
          <p className="text-xs font-semibold text-teal-700 mb-2">03 — TEAM COLLABORATION</p>
          <h3 className="text-3xl font-bold text-gray-900">Comments, context, <br/> and clarity</h3>
        </div>
        <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl shadow-xl">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-xl shadow">
              <p className="text-sm text-gray-500">Online Now</p>
              <div className="flex -space-x-2 mt-2">
                <div className="w-8 h-8 rounded-full bg-teal-400"></div>
                <div className="w-8 h-8 rounded-full bg-blue-400"></div>
                <div className="w-8 h-8 rounded-full bg-purple-400"></div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow">
              <p className="text-sm text-gray-500">Open Tasks</p>
              <p className="text-2xl font-bold">37</p>
            </div>
          </div>
        </div>
      </div>

    </section>
  )
}