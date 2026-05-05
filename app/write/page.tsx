// app/write/page.tsx
'use client';

import { useState } from 'react'; // 입력값을 관리하기 위한 도구
import { supabase } from '@/lib/supabase'; // 아까 만든 연결 통로
import { useRouter } from 'next/navigation'; // 페이지 이동을 위한 도구
import Link from 'next/link';

export default function WritePage() {
  const router = useRouter();
  
  // 사용자가 입력한 값들을 저장할 '바구니'들입니다. (파이썬 변수와 비슷해요)
  const [title, setTitle] = useState('');
  const [role, setRole] = useState('개발자');
  const [tech, setTech] = useState('');
  const [content, setContent] = useState('');

  // '등록' 버튼을 눌렀을 때 실행될 함수입니다.
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // 페이지 새로고침 방지

    // Supabase의 'posts' 표에 데이터를 집어넣습니다.
    const { error } = await supabase
      .from('posts')
      .insert([{ title, role, tech, content }]);

    if (error) {
      alert('에러가 발생했습니다: ' + error.message);
    } else {
      alert('성공적으로 등록되었습니다!');
      router.push('/list'); // 등록 성공 후 목록 페이지로 이동
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto bg-white p-10 rounded-2xl shadow-sm border border-gray-100">
        <Link href="/list" className="text-sm text-gray-500 hover:text-blue-600 mb-6 inline-block">← 목록으로 돌아가기</Link>
        <h2 className="text-3xl font-bold text-gray-900 mb-8">새 팀원 구인하기</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">프로젝트 제목</label>
            <input 
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)} // 입력할 때마다 바구니에 담기
              className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">모집 분야</label>
            <select 
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>개발자</option>
              <option>기획자</option>
              <option>디자이너</option>
              <option>마케터</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">필요 기술 스택</label>
            <input 
              value={tech}
              onChange={(e) => setTech(e.target.value)}
              placeholder="예: Next.js, Tailwind"
              className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">상세 설명</label>
            <textarea 
              required
              rows={5}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>

          <button 
            type="submit"
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-colors"
          >
            구인 글 등록하기
          </button>
        </form>
      </div>
    </main>
  );
}