//======================
// 콘텐츠 영역
//======================
const Content = ({ children, className }: { children: React.ReactNode; className?: string }) => {
    return <div className={`max-w-7xl mx-auto p-4 ${className}`}>{children}</div>;
};

export default Content;
