import axios from 'axios';
import Cookies from 'js-cookie';

import { AxiosError } from 'axios';

const API_URL = import.meta.env.VITE_API_URL as string;

const useAuth = () => {
    const token = Cookies.get('token');

    const checkAuth = async () => {
        try {
            await axios.get(`${API_URL}/posts/1`, {
                headers: {
                    Authorization: `Bearer ${token || ''}`,
                },
            });
            return true;
        } catch (error) {
            if (error instanceof AxiosError && error.status === 401) {
                return false;
            } else {
                return true;
            }
        }
    };

    // const isLoggedIn = !token ? false : checkAuth();

    const logout = () => {
        Cookies.remove('token');
        window.location.reload();
    };

    return { checkAuth, logout };
};

export default useAuth;
