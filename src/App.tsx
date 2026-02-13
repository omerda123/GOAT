import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import MainFeed from './pages/MainFeed';
import DiscoveryHub from './pages/DiscoveryHub';
import Upload from './pages/Upload';
import Profile from './pages/Profile';
import CategoryFeed from './pages/CategoryFeed';
import UploadVariant from './pages/UploadVariant';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/feed" element={<MainFeed />} />
        <Route path="/discovery" element={<DiscoveryHub />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/category" element={<CategoryFeed />} />
        <Route path="/upload-variant" element={<UploadVariant />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
