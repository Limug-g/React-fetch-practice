import styles from '@/pages/Home/HomeLayout/HomeLayout.module.css';
import { fetchPosts } from './api/posts';
import { useState, useEffect } from 'react';

function App() {
  //불러오는 데이터가 게시물 이므로 useState로 관리해야됨
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const getPosts = async () => {
      const data = await fetchPosts();
      setPosts(data);
    };

    getPosts();
  }, []);

  return (
    <main className={styles.HomePage}>
      <h1>게시물 앱</h1>
      <p className={styles.introText}>API 데이터 연동 실습을 시작합니다.</p>
      <ul>{posts.map((post) => (<li key={post.id}>{post.title}</li>))}</ul>
    </main>
  );
}

export default App;
