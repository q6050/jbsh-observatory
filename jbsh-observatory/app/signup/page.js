"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation"; // 페이지 이동을 위한 도구
import { auth, db } from "../../lib/firebase"; // 방금 만든 Firebase 도구 가져오기
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

export default function SignupPage() {
  const router = useRouter();
  
  // 입력 정보 상태들
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [name, setName] = useState("");
  const [cohort, setCohort] = useState(""); 
  const [studentId, setStudentId] = useState(""); 
  const [phone, setPhone] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== passwordConfirm) {
      alert("비밀번호가 일치하지 않습니다.");
      return;
    }

    try {
      // 1단계: Firebase Auth에 이메일/비번으로 계정 생성
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // 2단계: Firestore 데이터베이스의 'users' 컬렉션에 추가 정보 저장
      // 유저의 고유 아이디(uid)를 이름표로 사용해서 저장합니다.
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        email: email,
        name: name,
        cohort: Number(cohort),     // 기수는 숫자로 저장
        studentId: studentId,       // 학번 (4자리 문자열)
        phone: phone,               // 전화번호
        approved: false,            // 🚨 핵심: 처음 가입 시 무조건 '대기중(false)' 상태!
        banned: false,              // 차단 여부 기본값
        createdAt: new Date().toISOString() // 가입 일시
      });

      alert("회원가입 신청이 완료되었습니다! 관리자 승인 후 서비스 이용이 가능합니다.");
      
      // 가입이 끝났으니 로그인 페이지로 이동시킵니다.
      router.push("/login"); 

    } catch (error) {
      console.error("회원가입 에러 발생:", error);
      
      // 에러 메시지 한글화 처리
      if (error.code === "auth/email-already-in-use") {
        alert("이미 사용 중인 이메일 주소입니다.");
      } else if (error.code === "auth/weak-password") {
        alert("비밀번호는 최소 6자리 이상이어야 합니다.");
      } else {
        alert("가입 신청 중 오류가 발생했습니다: " + error.message);
      }
    }
  };

  return (
    <main className="max-w-md mx-auto px-4 py-12 min-h-screen">
      <div className="bg-white p-8 border border-gray-300 shadow-md rounded-lg">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2">회원가입</h2>
          <p className="text-gray-600 text-sm">
            전북과학고 천문대 관측 인원 등록을 위해 정보를 정확히 입력해 주세요.
          </p>
          <p className="text-red-600 font-bold text-xs mt-2">
            ※ 가입 후 관리자의 승인을 받아야 활동이 가능합니다.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* 이메일 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              이메일 (아이디) <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              required
              className="w-full border border-gray-300 p-2 rounded focus:outline-blue-500"
              placeholder="example@jbsh.kr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* 비밀번호 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              비밀번호 <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              required
              className="w-full border border-gray-300 p-2 rounded focus:outline-blue-500"
              placeholder="6자리 이상 입력"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* 비밀번호 확인 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              비밀번호 확인 <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              required
              className="w-full border border-gray-300 p-2 rounded focus:outline-blue-500"
              placeholder="비밀번호 다시 입력"
              value={passwordConfirm}
              onChange={(e) => setPasswordConfirm(e.target.value)}
            />
          </div>

          <hr className="my-6 border-gray-200" />

          {/* 기수 및 학번 */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                기수 (예: 14) <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center">
                <input
                  type="number"
                  required
                  className="w-full border border-gray-300 p-2 rounded focus:outline-blue-500"
                  placeholder="숫자만"
                  value={cohort}
                  onChange={(e) => setCohort(e.target.value)}
                />
                <span className="ml-2 text-gray-600">기</span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                학번 (예: 1101) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                maxLength={4}
                required
                className="w-full border border-gray-300 p-2 rounded focus:outline-blue-500"
                placeholder="4자리 숫자"
                value={studentId}
                onChange={(e) => {
                  const onlyNumber = e.target.value.replace(/[^0-9]/g, '').slice(0, 4);
                  setStudentId(onlyNumber);
                }}
              />
            </div>
          </div>

          {/* 이름 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              이름 (실명) <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              className="w-full border border-gray-300 p-2 rounded focus:outline-blue-500"
              placeholder="홍길동"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* 연락처 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              연락처 (휴대폰) <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              required
              className="w-full border border-gray-300 p-2 rounded focus:outline-blue-500"
              placeholder="010-XXXX-XXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-800 text-white font-bold py-3 rounded-lg hover:bg-blue-900 transition mt-6"
          >
            가입 신청하기
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-600">
          이미 계정이 있으신가요?{" "}
          <Link href="/login" className="text-blue-600 hover:underline font-bold">
            로그인하러 가기
          </Link>
        </div>
      </div>
    </main>
  );
}