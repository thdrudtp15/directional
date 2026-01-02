import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import PostList from './pages/PostList';
import PostDetail from './pages/PostDetail';
import PostCreate from './pages/PostCreate';
import PostModify from './pages/PostModify';
import Header from './components/layout/Header';
// import Footer from './components/layout/Footer';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import './App.css';

const queryClient = new QueryClient();

function App() {
    return (
        <QueryClientProvider client={queryClient}>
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
        </QueryClientProvider>
    );
}

export default App;
