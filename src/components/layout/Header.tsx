import { Link } from 'react-router-dom';

import Content from './Content';

const Header = () => {
    return (
        <header className="border-b border-gray-200">
            <Content>
                <div className="flex justify-between items-center">
                    <Link to="/">HOME</Link>
                    <div className="flex items-center gap-4">
                        <Link to="/post">Posts</Link>
                        <Link to="/post/new">New Post</Link>
                    </div>
                </div>
            </Content>
        </header>
    );
};

export default Header;
