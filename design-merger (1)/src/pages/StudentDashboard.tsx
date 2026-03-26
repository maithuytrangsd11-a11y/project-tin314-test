import React from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '../contexts/AuthContext';

export default function StudentDashboard() {
  const { currentUser, logout } = useAuth();

  return (
    <div className="bg-surface text-on-surface antialiased min-h-screen flex flex-col">
      <Navbar />
      <div className="flex pt-20 flex-1">
        {/* SideNavBar */}
        <aside className="h-[calc(100vh-80px)] w-64 fixed left-0 top-20 bg-[#f3f4f5] dark:bg-slate-900 flex flex-col p-4 gap-2 z-40">
          <div className="mb-6 px-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed font-bold text-xl uppercase">
                {currentUser?.email?.charAt(0) || 'S'}
              </div>
              <div className="overflow-hidden">
                <p className="font-manrope font-bold text-[#1B263B] text-sm truncate">{currentUser?.email}</p>
                <p className="text-xs text-on-surface-variant">Sinh viên FTU</p>
              </div>
            </div>
            <button className="w-full py-2.5 px-4 bg-white dark:bg-slate-800 text-[#008080] font-bold text-xs rounded-xl shadow-sm hover:translate-x-1 transition-transform border border-secondary/10">
              Tạo CV chuyên nghiệp
            </button>
          </div>
          <nav className="flex-1 space-y-1">
            <a className="flex items-center gap-3 px-4 py-3 bg-white dark:bg-slate-800 text-[#008080] shadow-sm rounded-lg font-manrope font-semibold text-sm" href="#">
              <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>bookmark</span>
              Việc làm đã lưu
            </a>
            <a className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-800/50 rounded-lg font-manrope font-semibold text-sm hover:translate-x-1 transition-transform" href="#">
              <span className="material-symbols-outlined text-[20px]">assignment_turned_in</span>
              Việc đã ứng tuyển
            </a>
            <a className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-800/50 rounded-lg font-manrope font-semibold text-sm hover:translate-x-1 transition-transform" href="#">
              <span className="material-symbols-outlined text-[20px]">auto_stories</span>
              Khóa học gợi ý
            </a>
            <a className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-800/50 rounded-lg font-manrope font-semibold text-sm hover:translate-x-1 transition-transform" href="#">
              <span className="material-symbols-outlined text-[20px]">settings</span>
              Cài đặt tài khoản
            </a>
          </nav>
          <div className="mt-auto pt-4 border-t border-outline-variant/10 space-y-1">
            <a className="flex items-center gap-3 px-4 py-3 text-slate-600 font-manrope font-semibold text-sm hover:translate-x-1 transition-transform" href="#">
              <span className="material-symbols-outlined text-[20px]">help</span>
              Hỗ trợ
            </a>
            <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 text-error font-manrope font-semibold text-sm hover:translate-x-1 transition-transform">
              <span className="material-symbols-outlined text-[20px]">logout</span>
              Đăng xuất
            </button>
          </div>
        </aside>
        {/* Main Content */}
        <main className="ml-64 flex-1 p-8 space-y-10">
          {/* Dashboard Header */}
          <header className="hero-gradient rounded-3xl p-10 text-white relative overflow-hidden shadow-xl">
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <h1 className="text-4xl font-extrabold font-headline mb-2 tracking-tight">Xin chào, {currentUser?.email?.split('@')[0] || 'Sinh viên'}</h1>
                <p className="text-on-primary-container text-lg opacity-90">Theo dõi hành trình thực tập của bạn</p>
              </div>
              <div className="flex -space-x-3">
                <div className="w-12 h-12 rounded-full border-2 border-primary-container bg-surface-container-low flex items-center justify-center overflow-hidden">
                  <img className="w-full h-full object-cover" alt="Student profile photo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBF1O7ObbjEAju9_9cbwmRYZfaPikM-8rclTFQHnHw3fKN_GNbX7d13pNbItdlKEGfJCZ00dEDg3ccWaZvJX8vQYzg7Un8D05r1Um0rpAOhJmcpb87-kODtCBiroGu9JKgjEJq26QKmvQRCbg_P6yVLURP7pe-QX1-ELDVAeI-MPyPu4-odJ7HJGtgsFRf-shDGjSgskcaO5ry50oP2R4JNuJORXdHc71okyblu57QDBMrvzBHsyb_5NH90jdTuN8c2Hjyg9OWc2nC6" />
                </div>
              </div>
            </div>
            {/* Abstract patterns */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-tertiary/20 rounded-full blur-3xl -ml-10 -mb-10"></div>
          </header>
          {/* 3 Statistic Cards */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border-l-4 border-secondary flex items-center justify-between group hover:scale-[1.02] transition-transform">
              <div>
                <p className="text-on-surface-variant font-medium text-sm mb-1 uppercase tracking-wider">Việc đã lưu</p>
                <h3 className="text-3xl font-black text-primary font-headline">12</h3>
              </div>
              <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>bookmark</span>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border-l-4 border-primary-container flex items-center justify-between group hover:scale-[1.02] transition-transform">
              <div>
                <p className="text-on-surface-variant font-medium text-sm mb-1 uppercase tracking-wider">Đã ứng tuyển</p>
                <h3 className="text-3xl font-black text-primary font-headline">05</h3>
              </div>
              <div className="w-12 h-12 bg-primary-container/10 rounded-xl flex items-center justify-center text-primary-container">
                <span className="material-symbols-outlined text-2xl">send</span>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border-l-4 border-tertiary-fixed-dim flex items-center justify-between group hover:scale-[1.02] transition-transform">
              <div>
                <p className="text-on-surface-variant font-medium text-sm mb-1 uppercase tracking-wider">Hạn nộp sắp tới</p>
                <h3 className="text-3xl font-black text-primary font-headline">02</h3>
              </div>
              <div className="w-12 h-12 bg-tertiary-fixed/30 rounded-xl flex items-center justify-center text-on-tertiary-fixed-variant">
                <span className="material-symbols-outlined text-2xl">event_upcoming</span>
              </div>
            </div>
          </section>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Saved Jobs Section */}
            <section className="lg:col-span-2 space-y-6">
              <div className="flex justify-between items-end">
                <h2 className="text-2xl font-bold font-headline text-primary">Việc làm đã lưu</h2>
                <a className="text-sm font-semibold text-secondary hover:underline" href="#">Xem tất cả</a>
              </div>
              <div className="space-y-4">
                {/* Job Card 1 */}
                <div className="bg-surface-container-lowest p-6 rounded-2xl group relative border border-outline-variant/10 hover:shadow-md transition-all">
                  <div className="flex gap-5">
                    <div className="w-14 h-14 rounded-xl bg-surface-container-low flex items-center justify-center shrink-0 border border-outline-variant/20">
                      <img className="w-10 h-10 object-contain" alt="Corporate company logo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyOoUzKFG5r6L1GGMdfFmCf4FeasPOBvIC4qa6yHDnFIWvN4tdvekMr8OYUualGJXWSyfvFLIPBs4jJRe2J0FFjquaynhuJ389aEoTR-nS_rN_zPf5VJDBqTCtMSZusrHF2X1bBwMFvuE1Qenu7IUIAD-MixlLyn9ZJO_gyLjlE8yrq--t2G3d-xiQVmzxgrNZ0PdLs0YuNyDVeBD-D_2MpXEuB4gJcuM_-8pAddbTN6jZ8o0XCfN0LxGr9f-bFnMCLWja8sBYVsmV" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <h4 className="font-bold text-lg text-primary group-hover:text-secondary transition-colors">Thực tập sinh Phân tích Dữ liệu (Data Analyst)</h4>
                        <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>bookmark</span>
                      </div>
                      <p className="text-on-surface-variant font-medium mb-4">Tập đoàn Viettel • Hà Nội</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                          <span className="material-symbols-outlined text-sm">schedule</span>
                          Hạn nộp: <span className="font-semibold text-primary">15/10/2024</span>
                        </div>
                        <button className="px-5 py-2 bg-secondary text-white text-sm font-bold rounded-xl hover:bg-on-secondary-fixed-variant transition-colors">Xem chi tiết</button>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Job Card 2 */}
                <div className="bg-surface-container-lowest p-6 rounded-2xl group relative border border-outline-variant/10 hover:shadow-md transition-all">
                  <div className="flex gap-5">
                    <div className="w-14 h-14 rounded-xl bg-surface-container-low flex items-center justify-center shrink-0 border border-outline-variant/20">
                      <img className="w-10 h-10 object-contain" alt="Tech startup logo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDN1MXc8Yg3MXOmzVtGD-HSdeY4FoA8_Kcza2XCKN3_sgVuFDKY5c2iF2UDm0J5QvVU26maLXJerVSlz4EukK3rYea_Ldd8DVHb6iK-KWoRopKbpzHW1WXUiQjgWbFY5n7xNI22T77JAXFIjZblienVGMshQcdrQiTzg3iB6GAeK6rzu6G7D4Q7ReTvA1pwsFZ2x_veVmnVVV91ZIGS-z0rzr2XFv6Z9PT19EUoNjM_sTgNYClUal_r4KrdUkOr35f7vLJRoYQHhrVu" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <h4 className="font-bold text-lg text-primary group-hover:text-secondary transition-colors">Thực tập sinh Marketing &amp; Truyền thông</h4>
                        <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>bookmark</span>
                      </div>
                      <p className="text-on-surface-variant font-medium mb-4">VNG Corporation • TP. Hồ Chí Minh</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                          <span className="material-symbols-outlined text-sm">schedule</span>
                          Hạn nộp: <span className="font-semibold text-primary">30/10/2024</span>
                        </div>
                        <button className="px-5 py-2 bg-secondary text-white text-sm font-bold rounded-xl hover:bg-on-secondary-fixed-variant transition-colors">Xem chi tiết</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Applied Jobs Status */}
              <div className="mt-12 space-y-6">
                <h2 className="text-2xl font-bold font-headline text-primary">Việc đã ứng tuyển</h2>
                <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm border border-outline-variant/10">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-surface-container-low border-b border-outline-variant/10">
                      <tr>
                        <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider">Vị trí</th>
                        <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider">Ngày nộp</th>
                        <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider text-right">Trạng thái</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant/10">
                      <tr className="hover:bg-surface-container/30 transition-colors">
                        <td className="px-6 py-4">
                          <p className="font-bold text-primary">Kế toán thực tập</p>
                          <p className="text-xs text-on-surface-variant">Big 4 Audit Co.</p>
                        </td>
                        <td className="px-6 py-4 text-sm text-on-surface-variant">20/09/2024</td>
                        <td className="px-6 py-4 text-right">
                          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">Phỏng vấn</span>
                        </td>
                      </tr>
                      <tr className="hover:bg-surface-container/30 transition-colors">
                        <td className="px-6 py-4">
                          <p className="font-bold text-primary">Business Analyst Intern</p>
                          <p className="text-xs text-on-surface-variant">FPT Software</p>
                        </td>
                        <td className="px-6 py-4 text-sm text-on-surface-variant">15/09/2024</td>
                        <td className="px-6 py-4 text-right">
                          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">Đang xem xét</span>
                        </td>
                      </tr>
                      <tr className="hover:bg-surface-container/30 transition-colors">
                        <td className="px-6 py-4">
                          <p className="font-bold text-primary">Graphic Design Intern</p>
                          <p className="text-xs text-on-surface-variant">Creative Agency</p>
                        </td>
                        <td className="px-6 py-4 text-sm text-on-surface-variant">10/09/2024</td>
                        <td className="px-6 py-4 text-right">
                          <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-bold">Đã nộp</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
            {/* Recommended Courses Sidebar */}
            <aside className="space-y-6">
              <div className="flex justify-between items-end">
                <h2 className="text-2xl font-bold font-headline text-primary">Khóa học gợi ý</h2>
              </div>
              <div className="space-y-4">
                {/* Course 1 */}
                <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10 group hover:shadow-lg transition-all">
                  <div className="relative h-32 w-full rounded-xl overflow-hidden mb-4">
                    <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Data analytics dashboard visualization" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDc1MT-w9xJxfn3Kuo9tK38yuhSKBn6qoZm4lcTyGcoZJ-KMQuSF3KFpKVXbNB80wVszSTpIEbjqdHLsYUzmIk2y6WiuUepV99DE7_mlADF1paRfbXopWsLvAznB37XsAC9iv00YsE5RnC2aeB0kHm4N4M2T5lzpllJzkKUAoAZo-1amUUpnS1u9A896vS03qLG4jE7ACrlqxQ2tir3fZBpX-smzOBwkT1HirYK_DW_HFZ8gBTTo0ut7wgGJ-DHg-BIveVh8jWUuhEb" />
                    <div className="absolute top-2 left-2 px-2 py-1 bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold rounded uppercase">Đối tác liên kết</div>
                  </div>
                  <span className="inline-block px-2 py-0.5 bg-secondary/10 text-secondary text-[10px] font-bold rounded mb-2">Đề xuất cho bạn</span>
                  <h4 className="font-bold text-primary mb-1 group-hover:text-secondary transition-colors">Excel cho thực tập sinh chuyên nghiệp</h4>
                  <p className="text-xs text-on-surface-variant line-clamp-2">Nắm vững các hàm nâng cao và Pivot Table phục vụ công việc thực tập.</p>
                  <button className="mt-4 w-full py-2 border border-secondary text-secondary text-xs font-bold rounded-xl group-hover:bg-secondary group-hover:text-white transition-all">Đăng ký ngay</button>
                </div>
                {/* Course 2 */}
                <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10 group hover:shadow-lg transition-all">
                  <div className="relative h-32 w-full rounded-xl overflow-hidden mb-4">
                    <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Basic data analysis graphs" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQylwdP-UTAQT38m-5MErcNxa0oJnsZs1ndIuUb-iVh6cv_UffOsn1BBATBq2Hsjm2mlN5FihcpRsjboDj7W-UwF0gJQsvBDkO9y0ap1evPSq_-v5IJJ3k2nBhuPuCYGDTwro0bJzTYICorMOr81FSB78XG7o-8dxAl055t9x6nlxYcml1nHWeD0_X2cX2ox8t-OxfJ2PQSOh_RF9QwAYgy0kKNczwyH-jTKZZyKdScnOpK4VwUgF9z84_3mw4fEgekoOpoItFcrdr" />
                    <div className="absolute top-2 left-2 px-2 py-1 bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold rounded uppercase">Đối tác liên kết</div>
                  </div>
                  <h4 className="font-bold text-primary mb-1 group-hover:text-secondary transition-colors">Phân tích dữ liệu cơ bản</h4>
                  <p className="text-xs text-on-surface-variant line-clamp-2">Xây dựng tư duy phân tích và cách sử dụng các công cụ BI phổ biến.</p>
                  <button className="mt-4 w-full py-2 border border-secondary text-secondary text-xs font-bold rounded-xl group-hover:bg-secondary group-hover:text-white transition-all">Đăng ký ngay</button>
                </div>
                {/* Course 3 */}
                <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10 group hover:shadow-lg transition-all">
                  <div className="relative h-32 w-full rounded-xl overflow-hidden mb-4">
                    <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Interview preparation session" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-_8safl-9yKZqRggwUNbgduI96gPOQjE6OQnyeBJj5pjLE0zcHNrqKYJjxwD6D-j_dVhcoSkSAGbDUk8x-tiXyce4iwDlMtstYI2FBK3aUYXtQDPM0SC423h2yzpNH0xYkJTlLdTnlx71NE5g7x_IW3-f8rPRyxWYmmApGNuZklJZdBO8RuMmimZkBVAdoO97_WRSpNmCHi-8P8EybjqcY9XLvtA7GXOZKZvmdOaau1PPMYQU1qCa-nxx7gcnGTslXRPtSWLAxgVE" />
                  </div>
                  <span className="inline-block px-2 py-0.5 bg-secondary/10 text-secondary text-[10px] font-bold rounded mb-2">Miễn phí</span>
                  <h4 className="font-bold text-primary mb-1 group-hover:text-secondary transition-colors">CV &amp; Phỏng vấn ấn tượng</h4>
                  <p className="text-xs text-on-surface-variant line-clamp-2">Bí kíp chinh phục nhà tuyển dụng ngay từ vòng hồ sơ.</p>
                  <button className="mt-4 w-full py-2 border border-secondary text-secondary text-xs font-bold rounded-xl group-hover:bg-secondary group-hover:text-white transition-all">Học ngay</button>
                </div>
              </div>
            </aside>
          </div>
        </main>
      </div>
      {/* Footer */}
      <footer className="bg-[#1B263B] dark:bg-slate-950 w-full mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center py-8 px-12 w-full max-w-7xl mx-auto">
          <div className="mb-4 md:mb-0">
            <div className="text-lg font-manrope font-bold text-[#f6c260]">FTU Internship Hub</div>
            <p className="font-inter text-xs font-normal text-slate-300 mt-1 opacity-70">© 2024 FTU Internship Hub. All rights reserved.</p>
          </div>
          <div className="flex gap-8">
            <a className="font-inter text-xs font-normal text-slate-300 hover:text-white transition-colors" href="#">Về chúng tôi</a>
            <a className="font-inter text-xs font-normal text-slate-300 hover:text-white transition-colors" href="#">Điều khoản</a>
            <a className="font-inter text-xs font-normal text-slate-300 hover:text-white transition-colors" href="#">Bảo mật</a>
            <a className="font-inter text-xs font-normal text-slate-300 hover:text-white transition-colors" href="#">Liên hệ</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
