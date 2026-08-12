//GET
const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

export const fetchPosts = async (page, limit) => {
  const response = await fetch(`${API_BASE_URL}/posts?_page=${page}_limit=${limit}`);

  if (!response.ok) {
    throw new Error('데이터를 불러오는데 실패했습니다.', response.statusText)
  }
  const data = await response.json();
  const totalCount = response.headers.get('X-Total-Count')
  return {data, totalCount: Number(totalCount)};
};
