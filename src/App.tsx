import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

import Home from './pages/Home';
import PostList from './pages/PostList';
import PostDetail from './pages/PostDetail';
import PostCreate from './pages/PostCreate';
import PostModify from './pages/PostModify';
import Header from './components/layout/Header';
// import Footer from './components/layout/Footer';

import './App.css';

const API_URL = import.meta.env.VITE_API_URL;
const LOGIN_ID = import.meta.env.VITE_LOGIN_ID;
const LOGIN_PW = import.meta.env.VITE_LOGIN_PW;

function App() {
    // 자동 로그인
    const { data, isLoading, error, isError } = useQuery({
        queryKey: ['login'],
        queryFn: () =>
            axios.post(`${API_URL}/auth/login`, {
                email: LOGIN_ID,
                password: LOGIN_PW,
            }),
    });

    console.log(data, isLoading, error, isError);

    return (
        <BrowserRouter>
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/post" element={<PostList />} />
                <Route path="/post/new" element={<PostCreate />} />
                <Route path="/post/modify/:id" element={<PostModify />} />
                <Route path="/post/:id" element={<PostDetail />} />
            </Routes>
            {/* <Footer /> */}
        </BrowserRouter>
    );
}

export default App;
