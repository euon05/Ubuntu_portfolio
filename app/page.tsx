import Image from "next/image";
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-10 bg-gray-100">
      <div className="bg-white shadow-xl rouned-2xl p-10 max-w-2xl w-full">
        <h1 className="text-4xl font-bold mb-4 text-center">오은채 포트폴리오</h1>
        <p className="text-lg text-gray-700 mb-6 text-center">안녕하세요 저는 정보보호학전공 <b>오은채입니다</b>
        </p>
        <div className="space-y-4">
          <div className="p-4 bg-gray-50 rounded-xl shadow-sm">
            <h2 className="text-2xl font-semibold mb-2">소개</h2>
            <p className="text-gray-600">
              웹서버,보안,네트위크 등 다양하게 모두 공부해보고 있습니다.
            </p>
          </div>
          <div className="p-4 bg-gray-50 rounded-xl shadow-sm">
            <h2 className="text-2xl font-semibold mb-2">
              기술 스택</h2>
              <ul className="list-disc list-inside text-gray-600">
                <li>Next.js /React</li>
                <li>Node.js</li>
                <li>MySQl.MongoDB</li>
                <li>Linux(Ubuntu),Nginx,Apache</li>
              </ul>
          </div>
          <div className="p-4 bg-gray-50 rounded-xl shadow-sm">
            <h2 className="text-2xl font-semibold mb-2">프로젝트</h2>
            <ul className="space-y-2 text-gray-600">
              <li>-포트폴리오 웹사이트 구축</li>
              <li>-LAMP+워드프레스 기반 웹서비스 구축</li>
              <li>-JAVA 도서관리 & 회원관리 시스템</li>
            </ul>
          </div>
          <div className="p-4 bg-gray-50 rounded-xl shadow-sm">
            <h2 className="text-2xl font-semibold mb-2">연락처</h2>
            <p className="text-gray-600">Email:yslove1670735@naver.com</p>
          </div>
        </div>
      </div>
    </main>
    );
  }