import './Last.css';
export default function Last() {
  return (
    <div className="bg-[#eef5f4]">

      {/* CTA SECTION */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-[#0a1f1d] to-[#0f2927] text-white p-10 md:p-16 rounded-2xl">
          <div className="flex-col lg:flex-row justify-between items-start lg:items-center gap-10">
            <div className="flex-1">
              <span className="inline-block text-xs px-3 py-1 rounded-full bg-teal-900/30 text-teal-300 font-semibold mb-4">
                ● GET STARTED TODAY
              </span>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Ready for a <br/>
                <span className="text-teal-400 italic">clearer workflow?</span>
              </h2>
              <p className="text-gray-400 mt-4 max-w-md text-sm">
                Join 50,000+ teams who replaced chaos with clarity. Set up in under 10 minutes.
              </p>
            </div>

            <div className="flex flex-col gap-3 w-full lg:w-auto mt-6 lg:mt-0">
              <button className="bg-teal-600 hover:bg-teal-500 px-7 py-3 rounded-full font-semibold">
                Start Free Trial →
              </button>
              <button className="border border-gray-700 hover:bg-gray-800 px-7 py-3 rounded-full font-semibold text-gray-300">
                Schedule a demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER SECTION */}
      <footer className="bg-[#0a1f1d] text-gray-500">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pb-12 border-b border-gray-800">

            <div className="col-span-2 md:col-span-1">
              <h3 className="text-white font-bold text-2xl mb-4">
                clear<span className="text-teal-400">wave</span>
              </h3>
              <p className="text-sm mb-5">The calm, powerful workspace for teams that want to focus on work — not on managing it.</p>
            </div>

            <div>
              <h4 className="text-gray-500 text-xs font-semibold tracking-[2px] mb-5">PRODUCT</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="hover:text-white">Features</a></li>
                <li><a href="#" className="hover:text-white">Pricing</a></li>
                <li><a href="#" className="hover:text-white">Integrations</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-gray-500 text-xs font-semibold tracking-[2px] mb-5">COMPANY</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-gray-500 text-xs font-semibold tracking-[2px] mb-5">SUPPORT</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="hover:text-white">Help Center</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-8 text-xs">
            <p>© 2026 Clearwave. Design by <span className="text-gray-400">TemplateMo</span></p>
          </div>
        </div>
      </footer>
    </div>
  )
}