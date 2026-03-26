import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { db } from '../firebase';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';

export default function Jobs() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>(
    searchParams.get('location') ? [searchParams.get('location') as string] : []
  );
  const [sortBy, setSortBy] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 5;

  useEffect(() => {
    const q = query(
      collection(db, 'jobs'),
      where('status', '==', 'active'),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const jobsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setJobs(jobsData);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching jobs:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    // Update state if URL changes
    const q = searchParams.get('q');
    const loc = searchParams.get('location');
    if (q !== null) setSearchTerm(q);
    if (loc !== null) {
      setSelectedLocations(prev => prev.includes(loc) ? prev : [...prev, loc]);
    }
  }, [searchParams]);

  const industries = ['Marketing / Truyền thông', 'Tài chính / Ngân hàng', 'Logistics / Xuất nhập khẩu', 'Kế toán / Kiểm toán', 'Nhân sự', 'Công nghệ thông tin', 'Truyền thông / Báo chí', 'Kinh doanh / Bán hàng', 'Pháp lý', 'Thiết kế / Nghệ thuật', 'Chăm sóc khách hàng', 'Du lịch / Khách sạn', 'Nghiên cứu thị trường'];
  const types = ['Toàn thời gian', 'Bán thời gian', 'Làm việc từ xa (Remote)'];
  const locations = ['Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng', 'Làm việc từ xa (Remote)'];

  const handleCheckboxChange = (setter: React.Dispatch<React.SetStateAction<string[]>>, value: string) => {
    setter(prev => 
      prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]
    );
    setCurrentPage(1); // Reset to page 1 on filter change
  };

  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const matchSearch = job.title?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          job.company?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchIndustry = selectedIndustries.length === 0 || selectedIndustries.includes(job.industry);
      const matchType = selectedTypes.length === 0 || selectedTypes.includes(job.type);
      const matchLocation = selectedLocations.length === 0 || selectedLocations.includes(job.location);
      
      return matchSearch && matchIndustry && matchType && matchLocation;
    }).sort((a, b) => {
      if (sortBy === 'newest') {
        return (b.createdAt?.toMillis() || 0) - (a.createdAt?.toMillis() || 0);
      }
      if (sortBy === 'deadline') {
        if (!a.deadline) return 1;
        if (!b.deadline) return -1;
        const dateA = new Date(a.deadline).getTime();
        const dateB = new Date(b.deadline).getTime();
        return dateA - dateB;
      }
      return 0;
    });
  }, [jobs, searchTerm, selectedIndustries, selectedTypes, selectedLocations, sortBy]);

  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);
  const currentJobs = filteredJobs.slice((currentPage - 1) * jobsPerPage, currentPage * jobsPerPage);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedIndustries([]);
    setSelectedTypes([]);
    setSelectedLocations([]);
    setSearchParams({});
    setCurrentPage(1);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    setCurrentPage(1);
    
    // Update URL
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set('q', value);
    } else {
      newParams.delete('q');
    }
    setSearchParams(newParams);
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-inter">
      <Navbar />
      {/* Main Content */}
      <main className="flex-1 pt-28 pb-16 px-4 sm:px-8 max-w-screen-2xl mx-auto w-full flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <aside className="w-full lg:w-72 shrink-0">
          <div className="bg-surface-container-lowest rounded-3xl shadow-sm border border-surface-container-low p-6 sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-extrabold text-[#1B263B] font-headline">Bộ lọc tìm kiếm</h2>
              <button onClick={clearFilters} className="text-sm text-secondary font-bold hover:underline">Xóa lọc</button>
            </div>
            {/* Search Input */}
            <div className="mb-6 relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
              <input 
                value={searchTerm}
                onChange={handleSearchChange}
                className="w-full pl-10 pr-4 py-3 bg-surface-container-low border border-surface-container-high rounded-xl focus:ring-2 focus:ring-secondary/40 focus:border-secondary outline-none transition-all text-sm" 
                placeholder="Tìm tên công việc, công ty..." 
                type="text" 
              />
            </div>
            {/* Filter Groups */}
            <div className="space-y-6">
              {/* Ngành nghề */}
              <div>
                <h3 className="font-bold text-on-surface mb-3 text-sm uppercase tracking-widest">Ngành nghề</h3>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                  {industries.map(industry => (
                    <label key={industry} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        checked={selectedIndustries.includes(industry)}
                        onChange={() => handleCheckboxChange(setSelectedIndustries, industry)}
                        className="w-4 h-4 rounded border-on-surface-variant text-secondary focus:ring-secondary/40" 
                      />
                      <span className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">{industry}</span>
                    </label>
                  ))}
                </div>
              </div>
              {/* Hình thức */}
              <div>
                <h3 className="font-bold text-on-surface mb-3 text-sm uppercase tracking-widest">Hình thức</h3>
                <div className="space-y-2">
                  {types.map(type => (
                    <label key={type} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        checked={selectedTypes.includes(type)}
                        onChange={() => handleCheckboxChange(setSelectedTypes, type)}
                        className="w-4 h-4 rounded border-on-surface-variant text-secondary focus:ring-secondary/40" 
                      />
                      <span className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">{type}</span>
                    </label>
                  ))}
                </div>
              </div>
              {/* Địa điểm */}
              <div>
                <h3 className="font-bold text-on-surface mb-3 text-sm uppercase tracking-widest">Địa điểm</h3>
                <div className="space-y-2">
                  {locations.map(location => (
                    <label key={location} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        checked={selectedLocations.includes(location)}
                        onChange={() => {
                          handleCheckboxChange(setSelectedLocations, location);
                          // Update URL location
                          const newParams = new URLSearchParams(searchParams);
                          const newLocations = selectedLocations.includes(location) 
                            ? selectedLocations.filter(l => l !== location)
                            : [...selectedLocations, location];
                          
                          if (newLocations.length > 0) {
                            newParams.set('location', newLocations[0]); // Just setting the first one for simplicity in URL
                          } else {
                            newParams.delete('location');
                          }
                          setSearchParams(newParams);
                        }}
                        className="w-4 h-4 rounded border-on-surface-variant text-secondary focus:ring-secondary/40" 
                      />
                      <span className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">{location}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </aside>
        {/* Job Listings */}
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-6 gap-4">
            <div>
              <h1 className="text-2xl font-black text-primary font-headline tracking-tight">Việc làm mới nhất</h1>
              <p className="text-on-surface-variant text-sm mt-1">Tìm thấy {filteredJobs.length} cơ hội thực tập phù hợp với bạn.</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-on-surface-variant font-medium">Sắp xếp theo:</span>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-surface-container-low border border-surface-container-high rounded-lg px-3 py-1.5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-secondary/40 cursor-pointer"
              >
                <option value="newest">Mới nhất</option>
                <option value="deadline">Hạn nộp gần nhất</option>
              </select>
            </div>
          </div>
          {/* Job List */}
          <div className="space-y-4">
            {loading ? (
              <div className="text-center py-12 bg-surface-container-lowest rounded-2xl border border-surface-container-low">
                <div className="w-8 h-8 border-4 border-secondary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <h3 className="text-lg font-bold text-on-surface">Đang tải dữ liệu...</h3>
              </div>
            ) : currentJobs.length > 0 ? currentJobs.map(job => (
              <Link to={`/job/${job.id}`} key={job.id} className="block">
                <div className={`bg-surface-container-lowest rounded-2xl p-6 shadow-sm border transition-all group relative overflow-hidden ${job.plan === 'premium' || job.plan === 'pro' ? 'border-secondary/30 hover:border-secondary hover:shadow-md' : 'border-surface-container-low hover:border-primary/30 hover:shadow-md'}`}>
                  {(job.plan === 'premium' || job.plan === 'pro') && (
                    <>
                      <div className="absolute top-0 right-0 bg-gradient-to-l from-secondary/20 to-transparent w-32 h-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                      <div className="absolute top-4 right-4 bg-secondary-container text-on-secondary-container text-[10px] font-black px-2 py-1 rounded-md uppercase tracking-wider flex items-center gap-1">
                        <span className="material-symbols-outlined text-[12px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span> Nổi bật
                      </div>
                    </>
                  )}
                  <div className="flex gap-5">
                    <div className="w-16 h-16 shrink-0 rounded-xl bg-white border border-surface-container-low flex items-center justify-center p-2 shadow-sm">
                      <div className={`w-10 h-10 bg-primary text-white flex items-center justify-center font-black text-xl rounded-full`}>
                        {job.company ? job.company.charAt(0).toUpperCase() : 'C'}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className={`text-lg font-bold font-headline transition-colors mb-1 ${job.plan === 'premium' || job.plan === 'pro' ? 'text-[#1B263B] group-hover:text-secondary' : 'text-[#1B263B] group-hover:text-primary'}`}>
                        {job.title}
                      </h3>
                      <p className="text-sm font-medium text-on-surface-variant mb-3">{job.company}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-surface-container-low rounded-md text-xs font-semibold text-on-surface-variant">
                          <span className="material-symbols-outlined text-[14px]">location_on</span> {job.location}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-surface-container-low rounded-md text-xs font-semibold text-on-surface-variant">
                          <span className="material-symbols-outlined text-[14px]">schedule</span> {job.type}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-surface-container-low rounded-md text-xs font-semibold text-on-surface-variant">
                          <span className="material-symbols-outlined text-[14px]">payments</span> {job.salary}
                        </span>
                      </div>
                      <div className="flex justify-between items-center mt-4 pt-4 border-t border-surface-container-low">
                        <span className="text-xs text-on-surface-variant flex items-center gap-1">
                          <span className="material-symbols-outlined text-[14px]">timer</span> Hạn nộp: {job.deadline}
                        </span>
                        <div className="flex gap-2">
                          <button className="p-2 text-on-surface-variant hover:text-error hover:bg-error/10 rounded-lg transition-colors" title="Lưu tin" onClick={(e) => e.preventDefault()}>
                            <span className="material-symbols-outlined text-xl">favorite_border</span>
                          </button>
                          <button className="px-4 py-2 bg-primary text-white text-sm font-bold rounded-lg hover:opacity-90 transition-opacity shadow-sm" onClick={(e) => e.preventDefault()}>Ứng tuyển</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            )) : (
              <div className="text-center py-12 bg-surface-container-lowest rounded-2xl border border-surface-container-low">
                <span className="material-symbols-outlined text-4xl text-on-surface-variant mb-2">search_off</span>
                <h3 className="text-lg font-bold text-on-surface">Không tìm thấy kết quả</h3>
                <p className="text-on-surface-variant text-sm mt-1">Vui lòng thử lại với từ khóa hoặc bộ lọc khác.</p>
                <button onClick={clearFilters} className="mt-4 px-4 py-2 bg-primary/10 text-primary font-bold rounded-lg hover:bg-primary/20 transition-colors">Xóa bộ lọc</button>
              </div>
            )}
            
            {/* Pagination */}
            {!loading && totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-8 pt-4">
                <button 
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="w-10 h-10 rounded-lg border border-surface-container-high flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="material-symbols-outlined text-sm">chevron_left</span>
                </button>
                
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button 
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-10 h-10 rounded-lg font-bold shadow-sm transition-colors ${
                      currentPage === page 
                        ? 'bg-primary text-white' 
                        : 'border border-surface-container-high text-on-surface-variant hover:bg-surface-container-low'
                    }`}
                  >
                    {page}
                  </button>
                ))}

                <button 
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="w-10 h-10 rounded-lg border border-surface-container-high flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="material-symbols-outlined text-sm">chevron_right</span>
                </button>
              </div>
            )}
          </div>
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
