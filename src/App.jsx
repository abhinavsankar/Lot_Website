import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';

// Core Pages
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Blog from './pages/Blog';
import Contact from './pages/Contact';

// Products & Services
import QNimAlphaGateway from './pages/products/QbitelBridge';
import WebsiteDevMarketing from './pages/services/WebsiteDevMarketing';
import AdvancedDataAnalytics from './pages/services/AdvancedDataAnalytics';
import Blockchain from './pages/services/Blockchain';
import DataAnalyticsBI from './pages/services/DataAnalyticsBI';
import GenerativeAIService from './pages/services/GenerativeAIService';
import CloudDevOpsService from './pages/services/CloudDevOpsService';

// Quantum Specific
import QuantumSecurityHub from './pages/QuantumSecurityHub';
import QuantumAssessment from './pages/QuantumAssessment';

// Services - IoT
import Iot from './pages/services/Iot';

// Industries
import Bfsi from './pages/industries/Bfsi';
import CommunicationsMediaTechnology from './pages/industries/CommunicationsMediaTechnology';
import TransportationLogistics from './pages/industries/TransportationLogistics';
import Retail from './pages/industries/Retail';

// Others
import CaseStudies from './pages/CaseStudies';
import Careers from './pages/Careers';
import Press from './pages/Press';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main Application Layout wrapper */}
        <Route path="/" element={<Layout />}>
          {/* Core Routes */}
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="products" element={<Products />} />
          <Route path="blog" element={<Blog />} />
          <Route path="contact" element={<Contact />} />

          {/* Products & Services Subpages */}
          <Route path="products/qnimalpha-gateway" element={<QNimAlphaGateway />} />
          <Route path="website-development-digital-marketing" element={<WebsiteDevMarketing />} />
          <Route path="advanced-data-analytics" element={<AdvancedDataAnalytics />} />
          <Route path="data-analytics" element={<DataAnalyticsBI />} />
          <Route path="blockchain" element={<Blockchain />} />
          
          <Route path="services/generative-ai" element={<GenerativeAIService />} />
          <Route path="services/cloud-devops" element={<CloudDevOpsService />} />
          <Route path="services/iot" element={<Iot />} />

          {/* Quantum Security */}
          <Route path="quantum-security" element={<QuantumSecurityHub />} />
          <Route path="quantum-assessment" element={<QuantumAssessment />} />

          {/* Industries */}
          <Route path="industries/bfsi" element={<Bfsi />} />
          <Route path="industries/communications-media-technology" element={<CommunicationsMediaTechnology />} />
          <Route path="industries/transportation-logistics" element={<TransportationLogistics />} />
          <Route path="industries/retail" element={<Retail />} />
          <Route path="industries/banking" element={<Navigate to="/industries/bfsi" replace />} />
          <Route path="industries/insurance" element={<Navigate to="/industries/bfsi" replace />} />

          {/* Strategic Info */}
          <Route path="case-studies" element={<CaseStudies />} />
          <Route path="careers" element={<Careers />} />
          <Route path="press" element={<Press />} />

          {/* Client-side 301/302 redirects for old WordPress paths */}
          <Route path="home2" element={<Navigate href="/" replace />} />
          <Route path="about2" element={<Navigate href="/about" replace />} />
          <Route path="contact2" element={<Navigate href="/contact" replace />} />
          <Route path="cloud-devops" element={<Navigate href="/advanced-data-analytics" replace />} />
          
          {/* Fallback route - redirect to homepage */}
          <Route path="*" element={<Navigate href="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
