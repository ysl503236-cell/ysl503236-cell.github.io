import { createBrowserRouter } from 'react-router-dom'
import Layout from '../components/layout/Layout'
import Home from '../pages/Home'
import About from '../pages/About'
import WorkExperience from '../pages/WorkExperience'
import Projects from '../pages/Projects'
import VibeCoding from '../pages/VibeCoding'
import Contact from '../pages/Contact'
import NotFound from '../pages/NotFound'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'work', element: <WorkExperience /> },
      { path: 'projects', element: <Projects /> },
      { path: 'vibe-coding', element: <VibeCoding /> },
      { path: 'contact', element: <Contact /> },
    ],
  },
  { path: '*', element: <NotFound /> },
])

export default router
