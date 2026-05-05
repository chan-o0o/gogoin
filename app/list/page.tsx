// app/list/page.tsx
'use client'; // 사용자의 화면에서 실시간으로 데이터가 변해야 하므로 필요합니다.

import { useEffect, useState } from 'react'; // 데이터를 불러오고 저장하기 위한 도구
import { supabase } from '@/lib/supabase'; // 우리가 만든 Supabase 연결 통로
import Link from 'next/link';

export default function ListPage() {
  // posts라는 이름의 바구니를 만들고, 처음에는 빈 리스트([])로 둡니다.
  // 파이썬의 posts = [] 와 비슷한 개념입니다.
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true); // 로딩 중인지 알려주는 표시

  // 이 함수는 Supabase에서 데이터를 가져오는 역할을 합니다.
  const fetchPosts = async () => {
    // 'posts' 표에서 모든 데이터를 선택('*')해서 가져오는데, 최신순으로 정렬합니다.
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('데이터를 가져오는데 실패했습니다:', error.message);
    } else {
      setPosts(data || []); // 가져온 데이터를 바구니에 담습니다.
    }
    setLoading(false); // 데이터 로딩이 끝났음을 표시합니다.
  };

  // 페이지가 처음 열릴 때(마치 파이썬 프로그램이 시작될 때처럼) 한 번 실행됩니다.
  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        
        {/* 상단 제목 구역 */}
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800">🚀 현재 모집 중인 팀</h2>
          <Link href="/write">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
              내 공고 올리기
            </button>
          </Link>
        </div>

        {/* 로딩 중일 때 보여줄 메시지 */}
        {loading ? (
          <p className="text-center text-gray-500">데이터를 불러오는 중입니다...</p>
        ) : (
          <div className="grid gap-6">
            {/* 만약 게시글이 하나도 없다면 안내 문구를 보여줍니다. */}
            {posts.length === 0 && (
              <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
                <p className="text-gray-500 text-lg">아직 등록된 구인 글이 없습니다.</p>
                <p className="text-gray-400 text-sm mt-2">첫 번째 구인 글의 주인공이 되어보세요!</p>
              </div>
            )}

            {/* 실제 저장된 데이터(posts)를 하나씩 꺼내어 카드로 만듭니다. */}
            {posts.map((post) => (
              <div key={post.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start">
                  <div>
                    {/* 모집 분야 (개발자, 기획자 등) */}
                    <span className="text-xs font-bold text-blue-500 uppercase tracking-wider bg-blue-50 px-2 py-1 rounded">
                      {post.role}
                    </span>
                    {/* 게시글 제목 */}
                    <h3 className="text-xl font-semibold text-gray-900 mt-2">{post.title}</h3>
                    {/* 기술 스택 */}
                    <p className="text-gray-500 mt-2 text-sm">필요 기술: {post.tech}</p>
                    {/* 상세 내용 (일부분만 보여주기) */}
                    <p className="text-gray-600 mt-4 text-sm line-clamp-2">{post.content}</p>
                  </div>
                  <span className="text-gray-400 text-xs">
                    {new Date(post.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}