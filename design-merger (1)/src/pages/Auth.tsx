import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [accountType, setAccountType] = useState('student');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (password.length < 6) {
      setError('Mật khẩu phải có ít nhất 6 ký tự.');
      setLoading(false);
      return;
    }

    try {
      if (isLogin) {
        // Login
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        // Check user role to redirect appropriately
        const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid));
        if (userDoc.exists()) {
          const role = userDoc.data().role;
          if (role === 'recruiter') {
            navigate('/employer/dashboard');
          } else {
            navigate('/student/dashboard');
          }
        } else {
          // Default fallback
          navigate('/student/dashboard');
        }
      } else {
        // Register
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        // Save user role to Firestore
        await setDoc(doc(db, 'users', userCredential.user.uid), {
          email: userCredential.user.email,
          role: accountType,
          createdAt: serverTimestamp()
        });
        
        if (accountType === 'recruiter') {
          navigate('/employer/dashboard');
        } else {
          navigate('/student/dashboard');
        }
      }
    } catch (err: any) {
      console.error('Auth error:', err);
      if (err.code === 'auth/email-already-in-use') {
        setError('Email đã tồn tại. Vui lòng đăng nhập.');
      } else if (err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found') {
        setError('Sai email hoặc mật khẩu.');
      } else if (err.code === 'auth/invalid-email') {
        setError('Email không hợp lệ.');
      } else if (err.code === 'auth/weak-password') {
        setError('Mật khẩu yếu. Vui lòng chọn mật khẩu mạnh hơn.');
      } else {
        setError('Đã xảy ra lỗi. Vui lòng thử lại.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-surface font-body text-on-surface antialiased min-h-screen">
      <main className="min-h-screen flex flex-col md:flex-row">
        {/* Left Side: Editorial Illustration & Content */}
        <section className="hidden md:flex md:w-1/2 auth-gradient p-12 lg:p-20 flex-col justify-between relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-[-5%] left-[-5%] w-64 h-64 bg-tertiary-fixed/5 rounded-full blur-2xl"></div>
          <div className="relative z-10">
            <div className="mb-12">
              <span className="text-2xl font-headline font-extrabold tracking-tighter text-white">FTU Internship Hub</span>
            </div>
            <div className="max-w-md">
              <h1 className="text-white font-headline text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-8">
                Bắt đầu hành trình nghề nghiệp của bạn
              </h1>
              <p className="text-primary-fixed/80 text-lg lg:text-xl font-light leading-relaxed">
                Khám phá những cơ hội thực tập tốt nhất, kết nối với các doanh nghiệp hàng đầu và xây dựng tương lai vững chắc ngay từ hôm nay.
              </p>
            </div>
          </div>
          <div className="relative z-10 mt-auto">
            <div className="flex items-center gap-4 p-6 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 max-w-sm">
              <div className="flex -space-x-3">
                <img className="w-10 h-10 rounded-full border-2 border-primary-container object-cover" alt="Sinh viên tốt nghiệp thành công" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQeF_pZOMpf3vXehuqW5hCk4R4ow2cyxqhJS0uvzWpoU8yOuVH9_aIDko_MVjdnFqX2RqNWrqxvsNHbQrZS0zSogEwzdNNe3YQliHKRf-ilapXHead7215ognxBJWDcTOaCFmaic2Z_8qLJx1mAFpb75gzEkNX0tgoCNnlu14CPA2vm0bnQ_yiNaVVNtfz2_b2nfDKFgqHQO5IP5ivrwjZYjnB5KHzHn1UORUo5n75bvijgB92gixrvJCEuhUGmIIg8uBE6l1BH5g_" />
                <img className="w-10 h-10 rounded-full border-2 border-primary-container object-cover" alt="Chuyên gia trẻ năng động" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCVO3341A-AIMTaucCDcbuIbA2ru2_YC2ChqwdBOsD9eXjOqad18Uw2tZL6krX5qtfpaH39QQ5eXhJNaQfsgxZXFiBLB1alnY3ltZLkyjJDWNBmx6g1CtxoecfMuN5LuN7N-tmWUVAYFOJ2Gy7nNzLKN4QR29Rco133GJuCBnPltVYwl6RanjqHvsiPMrxZ36mYg1hRB2-ohUlx8bWR-aE9XAvcQWP6sLzjyA8jIJpn5V3Zm4LbPRNBlj6x6oj3vE2i77FRxiUj3zA" />
                <img className="w-10 h-10 rounded-full border-2 border-primary-container object-cover" alt="Sinh viên thực tập tiêu biểu" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdU3Dd-Cves6I_iRgjYqN3MCrwmF_9auNNIcSJ1bc2QkbiMiyad03uYlMmPgwGDTmyLnmb7Y3i4dilJEh4pbsDd7JdXrhJJ5OJHZPFgl17pRdWy9Nsk3ZT-r9WfDmQTdotu6H0tR_XGzmDn9M-FjVYAYWWHb4WJKaR3qzly_eTqI9GCoM5BaIJFM9fRs0R5AbguU0IJEJh0ZXNMy64npG1AOK12KMXTgQ2hdDjQjN-5Ue5ZBXrbVf3QVZVs94tTZa1VQxuCX1JfH1h" />
              </div>
              <div className="text-white text-sm">
                <span className="block font-bold">10,000+ Sinh viên</span>
                <span className="text-white/60">đã tìm thấy công việc mơ ước</span>
              </div>
            </div>
          </div>
          {/* Background Image Integration */}
          <div className="absolute inset-0 z-0 opacity-20">
            <img className="w-full h-full object-cover grayscale" alt="Sinh viên học tập và thảo luận nhóm" src="https://hexure.com/wp-content/uploads/2024/10/Beyond-Horizons-LP-scaled.jpg" />
          </div>
        </section>
        {/* Right Side: Authentication Card */}
        <section className="w-full md:w-1/2 flex items-center justify-center p-6 lg:p-12 bg-surface">
          <div className="w-full max-w-md">
            {/* Mobile Branding */}
            <div className="md:hidden mb-8 text-center">
              <span className="text-2xl font-headline font-extrabold tracking-tighter text-primary">FTU Internship Hub</span>
            </div>
            <div className="surface-container-lowest p-8 lg:p-10 rounded-xl shadow-[0_32px_64px_-12px_rgba(0,0,0,0.04)] border border-outline-variant/20">
              {/* Tabs */}
              <div className="flex gap-1 p-1 bg-surface-container-low rounded-lg mb-10">
                <button 
                  onClick={() => { setIsLogin(true); setError(''); }}
                  className={`flex-1 py-2.5 text-sm font-semibold rounded-md transition-all ${isLogin ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant hover:bg-white/50'}`}
                >
                  Đăng nhập
                </button>
                <button 
                  onClick={() => { setIsLogin(false); setError(''); }}
                  className={`flex-1 py-2.5 text-sm font-semibold rounded-md transition-all ${!isLogin ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant hover:bg-white/50'}`}
                >
                  Đăng ký
                </button>
              </div>
              {/* Heading */}
              <div className="mb-8">
                <h2 className="text-3xl font-headline font-bold text-primary mb-2">
                  {isLogin ? 'Chào mừng bạn quay lại' : 'Tạo tài khoản mới'}
                </h2>
                <p className="text-on-surface-variant text-sm">
                  {isLogin ? 'Truy cập vào tài khoản để tiếp tục hành trình.' : 'Tham gia cộng đồng FTU Internship Hub ngay hôm nay.'}
                </p>
              </div>
              
              {error && (
                <div className="mb-6 p-3 bg-error-container text-on-error-container text-sm font-medium rounded-lg border border-error/20">
                  {error}
                </div>
              )}

              {/* Login Form */}
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-on-surface-variant block ml-1">Email</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-xl">mail</span>
                    <input 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-surface-container-low border-0 focus:ring-2 focus:ring-secondary/40 rounded-xl py-3.5 pl-12 pr-4 transition-all text-on-surface" 
                      placeholder="student@ftu.edu.vn" 
                      type="email" 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center px-1">
                    <label className="text-sm font-semibold text-on-surface-variant">Mật khẩu</label>
                    {isLogin && <a className="text-xs font-bold text-secondary hover:text-on-secondary-container transition-colors" href="#">Quên mật khẩu?</a>}
                  </div>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-xl">lock</span>
                    <input 
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-surface-container-low border-0 focus:ring-2 focus:ring-secondary/40 rounded-xl py-3.5 pl-12 pr-4 transition-all text-on-surface" 
                      placeholder="••••••••" 
                      type="password" 
                      minLength={6}
                    />
                  </div>
                </div>
                {/* Account Type Selection (Only for Register) */}
                {!isLogin && (
                  <div className="space-y-3 pt-2">
                    <label className="text-sm font-semibold text-on-surface-variant block ml-1">Loại tài khoản</label>
                    <div className="grid grid-cols-2 gap-4">
                      <label className="cursor-pointer">
                        <input 
                          checked={accountType === 'student'}
                          onChange={() => setAccountType('student')}
                          className="hidden peer" 
                          name="account_type" 
                          type="radio" 
                        />
                        <div className="flex items-center justify-center p-3 rounded-xl bg-surface-container-low border-2 border-transparent peer-checked:border-secondary peer-checked:bg-secondary-container/20 transition-all group">
                          <span className="text-sm font-bold text-on-surface-variant peer-checked:text-secondary">Sinh viên</span>
                        </div>
                      </label>
                      <label className="cursor-pointer">
                        <input 
                          checked={accountType === 'recruiter'}
                          onChange={() => setAccountType('recruiter')}
                          className="hidden peer" 
                          name="account_type" 
                          type="radio" 
                        />
                        <div className="flex items-center justify-center p-3 rounded-xl bg-surface-container-low border-2 border-transparent peer-checked:border-secondary peer-checked:bg-secondary-container/20 transition-all group">
                          <span className="text-sm font-bold text-on-surface-variant peer-checked:text-secondary">Nhà tuyển dụng</span>
                        </div>
                      </label>
                    </div>
                  </div>
                )}
                
                {isLogin && (
                  <div className="flex items-center gap-2 px-1">
                    <input className="w-4 h-4 rounded border-outline text-secondary focus:ring-secondary" id="remember" type="checkbox" />
                    <label className="text-sm text-on-surface-variant select-none" htmlFor="remember">Ghi nhớ đăng nhập</label>
                  </div>
                )}
                <button 
                  disabled={loading}
                  className="w-full auth-gradient text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/10 hover:scale-[1.01] transition-transform active:scale-95 duration-150 disabled:opacity-70" 
                  type="submit"
                >
                  {loading ? 'Đang xử lý...' : (isLogin ? 'Đăng nhập' : 'Đăng ký')}
                </button>
              </form>
              {/* Divider */}
              <div className="relative my-10 flex items-center">
                <div className="flex-grow border-t border-outline-variant/30"></div>
                <span className="flex-shrink mx-4 text-xs font-medium text-outline uppercase tracking-widest">Hoặc đăng nhập bằng</span>
                <div className="flex-grow border-t border-outline-variant/30"></div>
              </div>
              {/* Social Login */}
              <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center gap-3 py-3 px-4 rounded-xl border border-outline-variant/40 bg-white hover:bg-surface-container-low transition-colors group">
                  <img alt="Google" className="w-5 h-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCH3zDLaPvD4RurNJ2MPLOTYVMa47oBHgTFdzbD-qg3myj-BMuSWYnsRbmG3oGsjQyalMZf9MEeyHfWWnA6naZUO3FCODb6ajSYOxweW_cvEKurrrCNRZdJqk6kyNjb2jrgarB-p7qTA6Mlf7J4_2qacJ5wNs3_4Vm2Sfa7w_5N6xEI2B82ZVFZQULGUbiU1cmoo_WIxa65AI5q6aygmbcqbHQLFyDCh3elu6W7SM9s7KYe1R6cDnNWRBL1gxqhWVgCPn8YgIwvOg2H" />
                  <span className="text-sm font-bold text-on-surface-variant">Google</span>
                </button>
                <button className="flex items-center justify-center gap-3 py-3 px-4 rounded-xl border border-outline-variant/40 bg-white hover:bg-surface-container-low transition-colors group">
                  <img alt="LinkedIn" className="w-5 h-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_Sgf_ienJozNb_6bLxMB6k6H9_wwAP_0xwIdqqi5HI9Xh6jkqBMK_0KRPwMgPi0d-7ofveFO39yoNB_lK8g6VlytuYV0ZoEkDRpaCQpD-PMGqZV12FZOPVHWo83enfazJcg9jWAd2oUogmdHCjN-HeixJCGFSF8VwIUi4PXitdzCQEvz07hX1dIJFMXZ1dYHGTkINX6l_q_0kE-tmDsj32bF3pSvjH8B__KVcxplWkdhQLDefgBPewpfAz8L6av0z0kS2c7Ycwlaa" />
                  <span className="text-sm font-bold text-on-surface-variant">LinkedIn</span>
                </button>
              </div>
              {/* Footer Link */}
              <p className="mt-10 text-center text-sm text-on-surface-variant">
                {isLogin ? 'Chưa có tài khoản?' : 'Đã có tài khoản?'}
                <button 
                  onClick={() => { setIsLogin(!isLogin); setError(''); }}
                  className="text-secondary font-bold hover:underline transition-all ml-1"
                >
                  {isLogin ? 'Đăng ký ngay' : 'Đăng nhập'}
                </button>
              </p>
            </div>
            {/* Simple Footer */}
            <div className="mt-8 flex justify-center gap-6 text-[10px] text-outline uppercase font-bold tracking-widest">
              <a className="hover:text-primary transition-colors" href="#">Điều khoản</a>
              <a className="hover:text-primary transition-colors" href="#">Bảo mật</a>
              <a className="hover:text-primary transition-colors" href="#">Hỗ trợ</a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
