import React, {Suspense} from "react";
import { Navigate, Route, Routes } from "react-router-dom";

const DashboardPage = React.lazy(() => import('./pages/DashboardPage'));
const SettingsPage = React.lazy(() => import('./pages/SettingsPage'));
const ProjectsPage = React.lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailsPage = React.lazy(() => import('./pages/ProjectDetailsPage'))
const PageNotFound = React.lazy(() => import('./pages/PageNotFound'))

export default function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<DashboardPage/>}/>
        <Route path="/projects" element={<ProjectsPage/>}/>
        <Route path="/project/:projectid" element={<ProjectDetailsPage/>}/>
        <Route path="/settings" element={<SettingsPage/>}/>
        <Route path="/home" element={<Navigate to="/" replace/>}/>
        <Route path="*" element={<PageNotFound/>}/>
      </Routes>
    </Suspense>
  );
}