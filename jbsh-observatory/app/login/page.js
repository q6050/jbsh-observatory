"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { auth } from "../../lib/firebase"; // Firebase 인증 도구 가져오기
import { signInWithEmailAndPassword } from "firebase/auth";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      // Firebase를 통해 이메일과 비밀번호로 로그인 시도
      await signInWithEmailAndPassword(auth, email, password);
      
      alert("로그인 성공!");
      
      // 관리자 계정인지 확인해서 이동하는 페이지를 다르게 설정합니다.
      // (선생님의 실제 관리자 이메일로 변경해 주시면 됩니다!)
      if (email === "jbsh.star.friends@gmail.com") {
        router.push("/admin"); // 관리자는 대시보드로 이동
      } else {
        router.push("/"); // 일반 학생은 메인 홈으로 이동
      }

    } catch (error) {
      console.error("로그인 에러:", error);
      alert("이메일이나 비밀번호가 틀렸습니다. 다시 확인해 주세요!");
    }
  };

  return (
    <main className="max-w-md mx-auto px-4 py-12 min-h-screen flex flex-col justify-center">
      <div className="bg-white p-8 border border-gray-300 shadow-md rounded-lg">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2">로그인</h2>
          <p className="text-gray-600 text-sm">전북과학고 천문대 관측 시스템</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              이메일 (아이디)
            </label>
            <input
              type="email"
              required
              className="w-full border border-gray-300 p-2 rounded focus:outline-blue-500"
              placeholder="이메일을 입력하세요"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              비밀번호
            </label>
            <input
              type="password"
              required
              className="w-full border border-gray-300 p-2 rounded focus:outline-blue-500"
              placeholder="비밀번호를 입력하세요"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-800 text-white font-bold py-3 rounded-lg hover:bg-blue-900 transition"
          >
            로그인
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-600">
          아직 계정이 없으신가요?{" "}
          <Link href="/signup" className="text-blue-600 hover:underline font-bold">
            회원가입하러 가기
          </Link>
        </div>
      </div>
    </main>
  );
}