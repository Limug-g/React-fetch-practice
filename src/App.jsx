import styles from '@/pages/Home/HomeLayout/HomeLayout.module.css';
import { fetchPosts } from './api/posts';
import { useState, useEffect } from 'react';
import { Spinner } from './components/Spinner';
import { PostCard } from './pages/Home/PostCard';
import { Pagination } from './components/Pagination';

//상수 선언 -> 1)페이지 당 담을 아이템 수, 2)초기 페이지 (몇번째인지), 3)총 아이템 수
const POSTS_PER_PAGE = 12;
const INITIAL_PAGE = 1;
const INITIAL_TOTAL_ITEMS = 0;

function App() {
  //불러오는 데이터가 게시물 이므로 useState로 관리해야됨 => 로딩 성공 상태
  const [posts, setPosts] = useState([]);
  //로딩 상태 처리하는 과정 => 대기(true로 간주), 실패
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [currentPage, setCurrentPage] = useState(INITIAL_PAGE);
  const [totalItems, setTotalItems] = useState(INITIAL_TOTAL_ITEMS);
  const totalPages = Math.ceil(totalItems / POSTS_PER_PAGE);

  const goToPage = (selectedPage) => {
    if (selectedPage <= 0 || selectedPage > totalPages) {
      return;
    }

    setCurrentPage(selectedPage);
  };

  useEffect(() => {
    const getPosts = async () => {
      setIsLoading(true); //-> 로딩은 초반부터 진행 중이다
      setError(null);

      try {
        const { data, totalCount } = await fetchPosts(
          currentPage,
          POSTS_PER_PAGE,
        );
        setPosts(data);
        setTotalItems(totalCount)
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false); // -> 데이터 불러오는게 성공이든 실패든 로딩은 끝나야된다. 그래서 false
      }
    };

    getPosts(); //-> getPosts라는 함수는 데이터를 불러오고 게시물을 담는 posts 라는 값이
    //사용자의 이벤트에 따라 변경 될 때 이를 갱신해주는 함수이다. 데이터를 반환하는 함수가 아님!
  }, [currentPage]);

  //
  if (isLoading) {
    return <Spinner />;
  }

  if (error) {
    return <>에러 발생 : {error}</>;
  }
  //위의 조건문을 useEffect 안에서 실행하지 않은 이유
  //: if 문으로 return되는 값들은 화면에 보여지는 구문이기 때문이다.
  // useEffect는 화면에 보여지는 것이 아니라 오류가 날 경우 이를 대비하기 위해 있을 뿐 반환값이 없다.

  return (
    <main className={styles.HomePage}>
      <h1>게시물 앱</h1>
      <p className={styles.introText}>API 데이터 연동 실습을 시작합니다.</p>
      <ul>
        {posts.map((post) => (
          // <li key={post.id}>{post.title}</li>
          <PostCard key={post.id} post={post} />
        ))}
      </ul>
      <Pagination 
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={goToPage}/>
    </main>
  );
}

export default App;
