import { Link, useLocation } from 'react-router-dom';

function DashboardLayout({ children }) {
  const location = useLocation();

  // 현재 메뉴 활성화 체크용 함수
  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <div className="dashboard_container">
      {/* 1. 좌측 사이드바 */}
      <aside className="sidebar">
        <div className="logo_area">
          <span className="logo_icon"></span>
          <div>
            <h1>자유게시판</h1>
            <p>React SPA Board</p>
          </div>
        </div>

        <nav className="menu_list">
          <Link to="/" className={`menu_item ${isActive('/')}`}>
            <span className="menu_icon"></span> 대시보드
          </Link>
          <Link to="/posts" className={`menu_item ${isActive('/posts')}`}>
            <span className="menu_icon"></span> 게시글 목록
          </Link>
          <Link to="/favorites" className={`menu_item ${isActive('/favorites')}`}>
            <span className="menu_icon"></span> 즐겨찾기
          </Link>
          <Link to="/my-posts" className={`menu_item ${isActive('/my-posts')}`}>
            <span className="menu_icon"></span> 내가 작성한 글
          </Link>
          <Link to="/settings" className={`menu_item ${isActive('/settings')}`}>
            <span className="menu_icon">⚙️</span> 설정
          </Link>
        </nav>

        <div className="today_tip">
          
        </div>
      </aside>

      {/* 2. 우측 메인 영역 (상단 헤더 + 본문) */}
      <div className="main_content_wrapper">
        {/* 상단 헤더 */}
        <header className="main_header">
          <div className="search_bar">
            <input type="text" placeholder="제목, 내용, 작성자로 검색..." />
            <button className="search_btn">🔍</button>
          </div>
          <div className="header_right">
            <div className="theme_toggle">
            </div>
            <div className="user_profile">
              <span className="profile_img">👤</span>
              <span className="user_name">최선우 ⚙️</span>
            </div>
          </div>
        </header>

        {/* 페이지별 알맹이 콘텐츠가 들어가는 곳 */}
        <main className="page_body">
          {children}
        </main>

        <footer className="main_footer">
        </footer>
      </div>
    </div>
  );
}

export default DashboardLayout;