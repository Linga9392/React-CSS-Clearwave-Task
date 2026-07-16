import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Features from "./components/Features";
import Pricing from "./components/Pricing";
import Last from "./components/Last";

function App() {
  return (
    <div>
      <Navbar />
      <Home />      {/* Hero + 5 Phones - "Your workflows, finally clear" */}
      <Features />  {/* "Built for clarity at every scale" - 3 cards */}
      <Pricing />   {/* "Simple, transparent pricing" - 3 boxes $20 $60 $150 */}
      <Last />      {/* "Ready for a clearer workflow?" CTA + Footer */}
    </div>
  )
}

export default App;