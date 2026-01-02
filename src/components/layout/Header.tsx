import { Link } from 'react-router-dom';
import Cookies from 'js-cookie';

import Content from './Content';
import useAuth from '../../hooks/useAuth';

const Header = () => {
    const token = Cookies.get('token');
    const { logout } = useAuth();

    return (
        <header className="border-b border-gray-200">
            <Content>
                <div className="flex justify-between items-center">
                    <Link to="/">HOME</Link>
                    <div className="flex items-center gap-4">
                        <Link to="/post">게시글</Link>
                        <Link to="/post/new">게시글 쓰기</Link>
                        {token ? <button onClick={logout}>로그아웃</button> : <Link to="/login">로그인</Link>}
                    </div>
                </div>
            </Content>
        </header>
    );
};

export default Header;
