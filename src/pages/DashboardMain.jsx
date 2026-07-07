import { Link } from 'react-router-dom';

function DashboardMain() {
  // 상단 스탯 카드 데이터
  const stats = [
    { id: 1, title: '전체 게시글', count: 28, desc: '전체 등록된 게시글 수', icon: '💬', color: 'purple' },
    { id: 2, title: '오늘 조회수', count: 124, desc: '오늘 전체 조회수', icon: '👁️', color: 'blue' },
    { id: 3, title: '즐겨찾기', count: 7, desc: '내가 즐겨찾기한 글', icon: '⭐', color: 'orange' },
    { id: 4, title: '내가 작성한 글', count: 9, desc: '내가 작성한 게시글', icon: '✏️', color: 'green' },
  ];

  // 최근 게시글 리스트 데이터
  const recentPosts = [
    { no: 28, title: '게시판 목록 화면 만들기', isNotice: true, writer: '최선우', date: '2026-06-28', hits: 52, likes: 12 },
    { no: 27, title: '게시글 상세 화면 만들기', isNotice: false, writer: '최선우', date: '2026-05-27', hits: 18, likes: 3 },
    { no: 26, title: '컴포넌트 분리 기준에 대해', isNotice: false, writer: '최선우', date: '2026-05-26', hits: 32, likes: 7 },
    { no: 25, title: '글쓰기 화면 만들기', isNotice: false, writer: '최선우', date: '2026-05-25', hits: 21, likes: 2 },
    { no: 24, title: '수정 화면 만들기', isNotice: false, writer: '최선우', date: '2026-05-24', hits: 47, likes: 8 },
  ];

  return (
    <div className="dashboard_main">
      {/* 1. 상단 통계 카드 영역 */}
      <section className="stats_section">
        {stats.map(stat => (
          <div key={stat.id} className={`stat_card ${stat.color}`}>
            <div className="stat_icon">{stat.icon}</div>
            <div className="stat_info">
              <span className="stat_title">{stat.title}</span>
              <span className="stat_count">{stat.count}</span>
              <span className="stat_desc">{stat.desc}</span>
            </div>
          </div>
        ))}
      </section>

      {/* 2. 하단 하이브리드 영역 (테이블 + 사이드 위젯) */}
      <div className="content_grid">
        {/* 왼쪽: 최근 게시글 테이블 */}
        <section className="table_section">
          <div className="section_header">
            <h3>최근 게시글</h3>
            <Link to="/write" className="btn_write">+ 글쓰기</Link>
          </div>
          
          <table className="dashboard_table">
            <thead>
              <tr>
                <th>번호</th>
                <th>제목</th>
                <th>작성자</th>
                <th>작성일</th>
                <th>조회수</th>
                <th>좋아요</th>
              </tr>
            </thead>
            <tbody>
              {recentPosts.map(post => (
                <tr key={post.no}>
                  <td>{post.no}</td>
                  <td className="post_title_cell">
                    <Link to={`/view/${post.no}`}>{post.title}</Link>
                    {post.isNotice && <span className="badge_notice">공지</span>}
                  </td>
                  <td>{post.writer}</td>
                  <td>{post.date}</td>
                  <td>{post.hits}</td>
                  <td className="like_cell">❤️ {post.likes}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* 페이지네이션 */}
          <div className="dashboard_pagination">
            <button className="p_btn">&lt;&lt;</button>
            <button className="p_btn">&lt;</button>
            <button className="p_btn active">1</button>
            <button className="p_btn">2</button>
            <button className="p_btn">3</button>
            <button className="p_btn">&gt;</button>
            <button className="p_btn">&gt;&gt;</button>
          </div>
        </section>

        {/* 오른쪽: 위젯 바 */}
        <aside className="widget_section">
          {/* 인기 게시글 위젯 */}
          <div className="widget_card">
            <h4>🏆 인기 게시글</h4>
            <ul className="widget_list">
              <li><span className="rank">1</span> <p>게시판 목록 화면 만들기 ...</p> <span className="view_count">조회 52</span></li>
              <li><span className="rank">2</span> <p>게시판 상세 화면 만들기..</p> <span className="view_count">조회 63</span></li>
              <li><span className="rank">3</span> <p>컴포넌트 분리 기준에 대해</p> <span className="view_count">조회 32</span></li>
            </ul>
          </div>

          {/* 카테고리 위젯 */}
          <div className="widget_card">
            <h4>📁 카테고리</h4>
            <ul className="category_list">
              <li><span className="dot purple">●</span> 전체 <span className="count_badge">28</span></li>
              <li><span className="dot red">●</span> 공지사항 <span className="count_badge">3</span></li>
              <li><span className="dot green">●</span> 질문 <span className="count_badge">12</span></li>
              <li><span className="dot orange">●</span> 공유 <span className="count_badge">8</span></li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default DashboardMain;