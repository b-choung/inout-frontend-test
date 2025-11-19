import { useNavigate } from "react-router-dom";
import logo from "../assets/img/logo.webp";

function Home() {
  const navigate = useNavigate();
  return (
    <div
      style={{
        backgroundColor: "white",
        width: "100%",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "20px",
        fontFamily: "Cafe24 Ssurround",
      }}
    >
      <img src={logo} alt="logo" style={{ width: "64px", height: "auto" }} />
      <div
        style={{
          fontFamily: "Cafe24 Ssurround",
          fontSize: "16px",
          fontWeight: "bold",
        }}
      >
        인아웃 프론트엔드 테스트
      </div>

      <ul
        style={{
          fontFamily: "Campton, Noto Sans KR",
          fontSize: "14px",
          listStyle: "none",
          padding: 0,
          margin: 0,
          width: "80%",
          maxWidth: "400px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        {[
          "README.md 파일을 꼭 읽어주세요",
          "아래 쇼룸 상세페이지로 이동 버튼 클릭후 이동하는 페이지부터 작업을 시작해주세요",
          "UI 스타일링, 데이터 페칭, 상태관리 등 모든 라이브러리는 자유롭게 사용해주세요",
          "시간이 모자라 작업이 모두 완료되지 않았더라도 최대한 구현해서 보내주세요",
        ].map((text, i) => (
          <li
            key={i}
            style={{
              backgroundColor: "#f9f9ff",
              border: "1px solid #e0e0ff",
              borderRadius: "10px",
              padding: "12px 16px",
              lineHeight: "1.5",
              boxShadow: "0 2px 6px rgba(108, 99, 255, 0.08)",
              color: "#333",
              textAlign: "center",
            }}
          >
            {text}
          </li>
        ))}
      </ul>

      <button
        style={{
          width: "100px",
          height: "40px",
          background: "linear-gradient(135deg, #6c63ff, #8a85ff)",
          border: "none",
          borderRadius: "12px",
          color: "white",
          fontSize: "10px",
          fontWeight: "bold",
          fontFamily: "Cafe24 Ssurround",
          boxShadow: "0 6px 15px rgba(108, 99, 255, 0.3)",
          cursor: "pointer",
        }}
        onClick={() => {
          navigate("/showRoom/6916");
        }}
      >
        쇼룸 상세 페이지로 이동
      </button>
    </div>
  );
}

export default Home;
