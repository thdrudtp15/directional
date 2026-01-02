import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import PostList from './pages/PostList';
import PostDetail from './pages/PostDetail';
import PostCreate from './pages/PostCreate';
import PostModify from './pages/PostModify';
import Header from './components/layout/Header';
import Login from './pages/Login';
// import Footer from './components/layout/Footer';

import './App.css';

function App() {
    return (
        <BrowserRouter>
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/post" element={<PostList />} />
                <Route path="/post/new" element={<PostCreate />} />
                <Route path="/post/modify/:id" element={<PostModify />} />
                <Route path="/post/:id" element={<PostDetail />} />
                <Route path="/login" element={<Login />} />
            </Routes>
            {/* <Footer /> */}
        </BrowserRouter>
    );
}

export default App;
