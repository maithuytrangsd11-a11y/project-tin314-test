import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    const fetchRole = async () => {
      if (currentUser) {
        const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
        if (userDoc.exists()) {
          setRole(userDoc.data().role);
        }
      }
    };
    fetchRole();
  }, [currentUser]);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm border-b border-surface-container-low">
      <div className="flex justify-between items-center px-8 h-20 w-full max-w-screen-2xl mx-auto">
        <div className="flex items-center gap-8">
          <a href="/" className="text-2xl font-black text-[#1B263B] dark:text-slate-100 font-headline tracking-tight">FTU Internship Hub</a>
          <div className="hidden md:flex items-center gap-6">
            <a className="text-slate-600 dark:text-slate-400 hover:text-[#1B263B] dark:hover:text-white transition-colors font-semibold" href="/">Trang chủ</a>
            <a className="text-slate-600 dark:text-slate-400 hover:text-[#1B263B] dark:hover:text-white transition-colors font-semibold" href="/jobs">Việc làm</a>
            <a className="text-slate-600 dark:text-slate-400 hover:text-[#1B263B] dark:hover:text-white transition-colors font-semibold" href="/pricing">Bảng giá</a>
            
            {(!currentUser || role === 'recruiter') && (
              <a className="text-slate-600 dark:text-slate-400 hover:text-[#1B263B] dark:hover:text-white transition-colors font-semibold" href="/employer/dashboard">Dành cho nhà tuyển dụng</a>
            )}
            {role === 'student' && (
              <a className="text-slate-600 dark:text-slate-400 hover:text-[#1B263B] dark:hover:text-white transition-colors font-semibold" href="/student/dashboard">Dành cho sinh viên</a>
            )}
          </div>
        </div>
        <div className="flex items-center gap-4">
          {currentUser ? (
            <div className="flex items-center gap-4">
              {role === 'recruiter' && (
                <a href="/employer/post-job" className="hidden md:block bg-gradient-to-r from-primary to-primary-container text-white px-6 py-2.5 rounded-xl font-bold transition-all duration-300 ease-in-out hover:scale-105 active:scale-95 shadow-lg shadow-primary/10">
                  Đăng tin nhanh
                </a>
              )}
              <div className="flex items-center gap-2 ml-4">
                <span className="material-symbols-outlined text-on-surface-variant p-2 hover:bg-surface-container-low rounded-full cursor-pointer">notifications</span>
                <div className="h-10 w-10 rounded-full bg-surface-container-high overflow-hidden border-2 border-secondary-container flex items-center justify-center text-primary font-bold">
                  {currentUser.email?.charAt(0).toUpperCase()}
                </div>
                <button onClick={logout} className="ml-2 text-sm font-bold text-error hover:underline">Đăng xuất</button>
              </div>
            </div>
          ) : (
            <>
              <a href="/auth" className="text-on-surface-variant font-bold hover:text-primary transition-colors">Đăng nhập</a>
              <a href="/auth" className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold transition-all duration-300 ease-in-out hover:scale-105 active:scale-95 shadow-lg shadow-primary/20">Đăng ký</a>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
