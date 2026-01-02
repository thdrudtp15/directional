import axios from 'axios';
import { useMutation } from '@tanstack/react-query';
import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import { useState } from 'react';
import Content from '../components/layout/Content';
import { AxiosError } from 'axios';

const API_URL = import.meta.env.VITE_API_URL as string;

const Login = () => {
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);

    const navigate = useNavigate();

    const handleLogin = () => {
        if (emailRef.current?.value && passwordRef.current?.value) {
            login();
        } else {
            setErrorMessage('이메일과 비밀번호를 입력하세요');
        }
    };

    const { mutate: login, isPending } = useMutation({
        mutationFn: async () => {
            const response = await axios.post(`${API_URL}/auth/login`, {
                email: emailRef.current?.value,
                password: passwordRef.current?.value,
            });
            return response.data;
        },
        onSuccess: (response) => {
            Cookies.set('token', response.token);
            navigate('/');
        },
        onError: (error: AxiosError) => {
            if (error.status === 401) {
                setErrorMessage('이메일 또는 비밀번호가 일치하지 않습니다.');
            } else if (error.status === 500) {
                setErrorMessage('서버 오류가 발생했습니다.');
            } else {
                setErrorMessage('로그인에 실패했습니다.');
            }
        },
    });

    return (
        <Content className="flex flex-col justify-center">
            <h1>로그인</h1>
            <input type="text" placeholder="이메일을 입력하세요" ref={emailRef} />
            <input type="password" placeholder="비밀번호를 입력하세요" ref={passwordRef} />
            {errorMessage && <p className="text-red-500 text-sm">{errorMessage}</p>}
            <button onClick={() => handleLogin()} disabled={isPending}>
                {isPending ? '로그인 중...' : '로그인'}
            </button>
        </Content>
    );
};

export default Login;
