import React, { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import ScrollTop from './component2/ScrollTop';

// Lazy Load Pages
const Home = lazy(() => import('./pages/Home'));
const Solutionp = lazy(() => import('./pages/Solutionp'));
const Projectp = lazy(() => import('./pages/Projectp'));
const Aboutp = lazy(() => import('./pages/Aboutp'));
const Contactp = lazy(() => import('./pages/Contactp'));
const Plan = lazy(() => import('./pages/Plan'));
const ProjectDetails = lazy(() => import('./component/ProjectDetails'));
const Energy = lazy(() => import('./pages/Energy'));
const Villa = lazy(() => import('./component/Villa'));
const Works = lazy(() => import('./component/Work'));
const SolarGuide = lazy(() => import('./component/SolarGuide'));

// Loading Screen (jo aaye ga jab naya page load ho raha hoga)
function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F7F8F4]">
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#8DB65A]/30 border-t-[#8DB65A]" />
        <p className="text-xs font-bold tracking-[2px] text-[#4F7130]">LOADING</p>
      </div>
    </div>
  );
}

function App() {
  return (
    <>
      <ScrollTop />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/solutions' element={<Solutionp />} />
          <Route path='/projects' element={<Projectp />} />
          <Route path='/about' element={<Aboutp />} />
          <Route path='/contact' element={<Contactp />} />
          <Route path='/plan' element={<Plan />} />
          <Route path='/projectD' element={<ProjectDetails />} />
          <Route path="/energy" element={<Energy />} />
          <Route path="/villa" element={<Villa />} />
          <Route path="/works" element={<Works />} />
          <Route path="/SolarGuide" element={<SolarGuide />} />
        </Routes>
      </Suspense>
    </>
  )
}

export default App;