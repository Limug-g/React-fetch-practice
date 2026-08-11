import styles from '@/pages/Home/HomeLayout/HomeLayout.module.css';
import { fetchPosts } from './api/posts';
import { useState, useEffect } from 'react';

function App() {
  //불러오는 데이터가 게시물 이므로 useState로 관리해야됨 => 로딩 성공 상태
  const [posts, setPosts] = useState([]);
  //로딩 상태 처리하는 과정 => 대기(true로 간주), 실패
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getPosts = async () => {
      setIsLoading(true); //-> 로딩은 초반부터 진행 중이다
      setError(null);

      try {
        const data = await fetchPosts();
        setPosts(data);
      } catch (error) {
        setError(error.message)
      } finally{
        setIsLoading(false) // -> 데이터 불러오는게 성공이든 실패든 로딩은 끝나야된다. 그래서 false
      }
    };

    getPosts();
  }, []);

  if(isLoading){
    return 
  }

  return (
    <main className={styles.HomePage}>
      <h1>게시물 앱</h1>
      <p className={styles.introText}>API 데이터 연동 실습을 시작합니다.</p>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </main>
  );
}

export default App;
