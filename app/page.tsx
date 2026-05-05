// app/page.tsx

// Next.js에서 페이지 이동을 담당하는 Link 컴포넌트를 가져옵니다.
import Link from 'next/link';

export default function Home() {
  return (
    // 배경색, 정렬 등을 담당하는 메인 컨테이너입니다.
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-white text-black">
      
      {/* 서비스 이름과 설명을 보여주는 구역 */}
      <div className="text-center">
        <h1 className="text-6xl font-bold tracking-tight text-blue-600">
          gogoin
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-600">
          대학생 창업의 시작, 여기서 팀원을 찾아보세요.
        </p>
      </div>

      {/* 버튼들이 모여있는 구역 */}
      <div className="mt-10 flex items-center justify-center gap-x-6">
        
        {/* '구인 글 보러가기' 버튼: 클릭 시 /list 페이지로 이동합니다. */}
        <Link href="/list">
          <button className="rounded-md bg-blue-600 px-6 py-3 text-white font-semibold hover:bg-blue-500 transition-colors">
            구인 글 보러가기
          </button>
        </Link>

        {/* '글쓰기' 버튼: 클릭 시 /write 페이지로 이동합니다. */}
        <Link href="/write">
          <button className="text-sm font-semibold leading-6 text-gray-900 border border-gray-300 px-6 py-3 rounded-md hover:bg-gray-50">
            글쓰기
          </button>
        </Link>
        
      </div>

    </main>
  );
}