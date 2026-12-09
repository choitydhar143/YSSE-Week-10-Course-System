import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import About from './pages/About';
import Notices from './pages/Notices';
import Events from './pages/Events';
import Programs from './pages/Programs';
import ProgramDetails from './pages/ProgramDetails';
import LearningCatalog from './pages/LearningCatalog';
import Courses from './pages/Courses';
import CourseDetails from './pages/CourseDetails';
import Enrollment from './pages/Enrollment';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

export default function App() {
  return <Routes><Route element={<MainLayout/>}>
    <Route path="/" element={<Home/>}/>
    <Route path="/about" element={<About/>}/>
    <Route path="/notices" element={<Notices/>}/>
    <Route path="/events" element={<Events/>}/>
    <Route path="/programs" element={<Programs/>}/>
    <Route path="/learning-catalog" element={<LearningCatalog/>}/>
    <Route path="/courses" element={<Courses/>}/>
    <Route path="/courses/:id" element={<CourseDetails/>}/>
    <Route path="/courses/:id/enroll" element={<Enrollment/>}/>
    <Route path="/programs/:id" element={<ProgramDetails/>}/>
    <Route path="/contact" element={<Contact/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Route></Routes>;
}
