import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';

export default function JobDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [job, setJob] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJob = async () => {
      if (!id) return;
      try {
        const docRef = doc(db, 'jobs', id);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          setJob({ id: docSnap.id, ...docSnap.data() });
        } else {
          console.log("No such document!");
          navigate('/jobs');
        }
      } catch (error) {
        console.error("Error fetching job:", error);
        navigate('/jobs');
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="bg-surface text-on-surface min-h-screen flex flex-col font-inter">
        <Navbar />
        <main className="flex-1 pt-32 pb-16 px-4 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </main>
      </div>
    );
  }

  if (!job) {
    return null; // Handled by redirect
  }

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-inter">
      <Navbar />
      
      <main className="flex-1 pt-28 pb-16 px-4 sm:px-8 max-w-screen-xl mx-auto w-full">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-on-surface-variant mb-6">
          <Link to="/" className="hover:text-primary transition-colors">Trang chủ</Link>
          <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          <Link to="/jobs" className="hover:text-primary transition-colors">Việc làm</Link>
          <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          <span className="text-on-surface font-medium truncate">{job.title}</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-1 space-y-6">
            {/* Header Card */}
            <div className="bg-surface-container-lowest rounded-3xl p-8 shadow-sm border border-surface-container-low relative overflow-hidden">
              {(job.plan === 'premium' || job.plan === 'pro') && (
                <div className="absolute top-0 right-0 bg-gradient-to-l from-secondary/20 to-transparent w-48 h-full opacity-100 pointer-events-none"></div>
              )}
              <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center relative z-10">
                <div className="w-24 h-24 shrink-0 rounded-2xl bg-white border border-surface-container-low flex items-center justify-center p-2 shadow-sm">
                  <div className={`w-16 h-16 bg-primary text-white flex items-center justify-center font-black text-3xl rounded-full`}>
                    {job.company ? job.company.charAt(0).toUpperCase() : 'C'}
                  </div>
                </div>
                <div className="flex-1">
                  <h1 className="text-3xl font-black text-[#1B263B] font-headline mb-2">{job.title}</h1>
                  <p className="text-lg font-bold text-on-surface-variant mb-4">{job.company}</p>
                  <div className="flex flex-wrap gap-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface-container-low rounded-lg text-sm font-semibold text-on-surface-variant">
                      <span className="material-symbols-outlined text-[18px]">location_on</span> {job.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface-container-low rounded-lg text-sm font-semibold text-on-surface-variant">
                      <span className="material-symbols-outlined text-[18px]">schedule</span> {job.type}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface-container-low rounded-lg text-sm font-semibold text-on-surface-variant">
                      <span className="material-symbols-outlined text-[18px]">payments</span> {job.salary || 'Thỏa thuận'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Job Details */}
            <div className="bg-surface-container-lowest rounded-3xl p-8 shadow-sm border border-surface-container-low space-y-8">
              <section>
                <h2 className="text-xl font-bold text-[#1B263B] font-headline mb-4 flex items-center gap-2 border-b border-surface-container-low pb-2">
                  <span className="material-symbols-outlined text-secondary">description</span> Mô tả công việc
                </h2>
                <p className="text-on-surface-variant leading-relaxed whitespace-pre-line">
                  {job.description}
                </p>
              </section>

              {job.requirements && job.requirements.length > 0 && (
                <section>
                  <h2 className="text-xl font-bold text-[#1B263B] font-headline mb-4 flex items-center gap-2 border-b border-surface-container-low pb-2">
                    <span className="material-symbols-outlined text-secondary">task_alt</span> Yêu cầu ứng viên
                  </h2>
                  <ul className="space-y-3">
                    {job.requirements.map((req: string, index: number) => (
                      <li key={index} className="flex items-start gap-3 text-on-surface-variant">
                        <span className="material-symbols-outlined text-secondary text-[20px] mt-0.5">check_circle</span>
                        <span className="leading-relaxed">{req}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <section>
                <h2 className="text-xl font-bold text-[#1B263B] font-headline mb-4 flex items-center gap-2 border-b border-surface-container-low pb-2">
                  <span className="material-symbols-outlined text-secondary">card_giftcard</span> Quyền lợi
                </h2>
                <ul className="space-y-3 text-on-surface-variant">
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-[20px] mt-0.5">check_circle</span>
                    <span className="leading-relaxed">Môi trường làm việc chuyên nghiệp, năng động.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-[20px] mt-0.5">check_circle</span>
                    <span className="leading-relaxed">Được đào tạo và hướng dẫn bởi các chuyên gia trong ngành.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-[20px] mt-0.5">check_circle</span>
                    <span className="leading-relaxed">Cơ hội trở thành nhân viên chính thức sau kỳ thực tập.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-[20px] mt-0.5">check_circle</span>
                    <span className="leading-relaxed">Hỗ trợ dấu mộc thực tập và số liệu làm báo cáo.</span>
                  </li>
                </ul>
              </section>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="w-full lg:w-80 shrink-0 space-y-6">
            {/* Action Card */}
            <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-surface-container-low sticky top-28">
              <div className="flex items-center gap-2 text-error font-bold mb-6 bg-error/10 px-4 py-2 rounded-xl w-fit">
                <span className="material-symbols-outlined">timer</span> Hạn nộp: {job.deadline}
              </div>
              <button className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity shadow-lg shadow-primary/20 mb-4">
                Ứng tuyển ngay
              </button>
              <button className="w-full bg-surface-container-low text-on-surface-variant py-4 rounded-xl font-bold hover:bg-surface-container-high transition-colors flex items-center justify-center gap-2">
                <span className="material-symbols-outlined">favorite_border</span> Lưu tin tuyển dụng
              </button>
              
              <div className="mt-6 pt-6 border-t border-surface-container-low">
                <h3 className="font-bold text-on-surface mb-4">Chia sẻ tin tuyển dụng</h3>
                <div className="flex gap-3">
                  <button className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center hover:bg-blue-200 transition-colors">
                    <span className="material-symbols-outlined">share</span>
                  </button>
                  <button className="w-10 h-10 rounded-full bg-surface-container-low text-on-surface-variant flex items-center justify-center hover:bg-surface-container-high transition-colors">
                    <span className="material-symbols-outlined">link</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Company Info Card */}
            <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-surface-container-low">
              <h3 className="font-bold text-[#1B263B] font-headline mb-4 text-lg">Thông tin công ty</h3>
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-12 h-12 bg-primary text-white flex items-center justify-center font-black text-xl rounded-xl`}>
                  {job.company ? job.company.charAt(0).toUpperCase() : 'C'}
                </div>
                <div>
                  <h4 className="font-bold text-on-surface">{job.company}</h4>
                  <a href="#" className="text-sm text-secondary hover:underline">Xem trang công ty</a>
                </div>
              </div>
              <div className="space-y-3 text-sm text-on-surface-variant">
                <p className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-[18px]">location_on</span>
                  <span>{job.location}</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-[18px]">domain</span>
                  <span>{job.industry || 'Không xác định'}</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-[18px]">group</span>
                  <span>100 - 500 nhân viên</span>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center px-12 py-8 w-full max-w-screen-2xl mx-auto">
          <div className="mb-4 md:mb-0">
            <span className="font-manrope font-bold text-[#1B263B] dark:text-white">FTU Internship Hub</span>
            <span className="mx-2 text-slate-300">|</span>
            <span className="font-inter text-xs text-slate-500 dark:text-slate-400">© 2024 FTU Internship Hub. All rights reserved.</span>
          </div>
          <div className="flex gap-8">
            <a className="text-slate-500 dark:text-slate-400 font-inter text-xs hover:text-[#1B263B] dark:hover:text-white transition-colors" href="#">Liên hệ</a>
            <a className="text-slate-500 dark:text-slate-400 font-inter text-xs hover:text-[#1B263B] dark:hover:text-white transition-colors" href="#">Điều khoản</a>
            <a className="text-slate-500 dark:text-slate-400 font-inter text-xs hover:text-[#1B263B] dark:hover:text-white transition-colors" href="#">Bảo mật</a>
            <a className="text-slate-500 dark:text-slate-400 font-inter text-xs hover:text-[#1B263B] dark:hover:text-white transition-colors" href="#">Hỗ trợ</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
