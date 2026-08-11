//GET
const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

export const fetchPosts = async () => {
  const response = await fetch(`${API_BASE_URL}/posts?_limit=12`);

  if (!response.ok) {
    console.error('데이터를 불러오는데 실패했습니다.', response.statusText);
  }

  return response.json();
};
