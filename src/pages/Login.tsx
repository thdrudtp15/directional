import axios from 'axios';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import { useEffect, useState } from 'react';
import Content from '../components/layout/Content';
import { AxiosError } from 'axios';

import Input from '../components/ui/Input';
import useAuth from '../hooks/useAuth';

const API_URL = import.meta.env.VITE_API_URL as string;

const Login = () => {
    const { checkAuth } = useAuth();

    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');

    const navigate = useNavigate();

    const handleLogin = () => {
        if (email && password) {
            login();
        } else {
            setErrorMessage('이메일과 비밀번호를 입력하세요');
        }
    };

    const { mutate: login, isPending } = useMutation({
        mutationFn: async () => {
            const response = await axios.post(`${API_URL}/auth/login`, {
                email: email,
                password: password,
            });
            return response.data;
        },
        onSuccess: (response) => {
            Cookies.set('token', response.token);
            navigate('/');
            window.location.reload();
        },
        onError: (error: AxiosError) => {
            if (error.status === 401) {
                setErrorMessage('이메일 또는 비밀번호가 일치하지 않습니다.');
                setPassword('');
            } else if (error.status === 500) {
                setErrorMessage('서버 오류가 발생했습니다.');
            } else {
                setErrorMessage('로그인에 실패했습니다.');
            }
        },
    });

    useEffect(() => {
        const check = async () => {
            const isLoggedIn = await checkAuth();
            if (isLoggedIn) {
                navigate('/');
            }
        };
        check();
    }, [checkAuth, navigate]);

    return (
        <Content className="flex flex-col justify-center">
            <h1 className="font-bold text-2xl mb-4">로그인</h1>
            <div className="flex flex-col gap-2 mb-4">
                <Input
                    type="text"
                    placeholder="이메일을 입력하세요"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <Input
                    type="password"
                    placeholder="비밀번호를 입력하세요"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                {errorMessage && <p className="text-red-500 text-sm">{errorMessage}</p>}
            </div>
            <button
                className="bg-blue-500 text-white p-2 rounded-md cursor-pointer"
                onClick={() => handleLogin()}
                disabled={isPending}
            >
                {isPending ? '로그인 중...' : '로그인'}
            </button>
        </Content>
    );
};

export default Login;
