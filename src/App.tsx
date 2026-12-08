import { Route, Routes } from "react-router-dom"
import { Footer, Header, Motion, ScrollToTop } from "./components"
import About from "./pages/About"
import Capabilities from "./pages/Capabilities"
import Careers from "./pages/Careers"
import ContactPage from "./pages/ContactPage"
import Ecosystem from "./pages/Ecosystem"
import Home from "./pages/Home"
import Industries from "./pages/Industries"
import Insights from "./pages/Insights"
import Mithr from "./pages/Mithr"
import Privacy from "./pages/Privacy"
import Products from "./pages/Products"
import QFace from "./pages/QFace"
import QTap from "./pages/QTap"
import ResponsibleAI from "./pages/ResponsibleAI"
import Topic from "./pages/Topic"

export default function App() {
  return (
    <>
      <ScrollToTop />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/capabilities" element={<Capabilities />} />
        <Route path="/capabilities/:slug" element={<Topic kind="capability" />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/industries/:slug" element={<Topic kind="industry" />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/mithr" element={<Mithr />} />
        <Route path="/products/q-tap" element={<QTap />} />
        <Route path="/products/q-face" element={<QFace />} />
        <Route path="/products/:slug" element={<Topic kind="product" />} />
        <Route path="/about" element={<About />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/insights/:slug" element={<Topic kind="insight" />} />
        <Route path="/responsible-ai" element={<ResponsibleAI />} />
        <Route path="/ecosystem" element={<Ecosystem />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<Privacy />} />
      </Routes>
      <Footer />
      <Motion />
    </>
  )
}
