export default function Fallback() {
  return (
    <div className="flex justify-center items-center h-[calc(100vh-78px)]">
      <div className="relative">
        <p className="text-center text-[#6b63ff] font-bold">
          데이터 로딩에 문제가 발생했습니다.
          <br />
          페이지를 새로고침 해주세요.
        </p>
      </div>
    </div>
  );
}
