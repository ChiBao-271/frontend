import { useState, useRef, useEffect } from 'react';
import { DateRange } from 'react-date-range';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';
import { addDays, format, parse, isValid } from 'date-fns';
import { vi } from 'date-fns/locale';

const Home = () => {
    // 1. STATE QUẢN LÝ POPUP
    const [openLocation, setOpenLocation] = useState(false);
    const [openDate, setOpenDate] = useState(false);
    const [openGuest, setOpenGuest] = useState(false);

    // 2. STATE ĐỊA ĐIỂM
    const [searchLocation, setSearchLocation] = useState('');

    // 3. STATE LỊCH (2 TABS)
    const [calendarMode, setCalendarMode] = useState('exact');

    const [dateRange, setDateRange] = useState([
        {
            startDate: new Date(),
            endDate: addDays(new Date(), 2),
            key: 'selection'
        }
    ]);

    // State phụ để xử lý ô nhập tay (chỉ nhận số và dấu /)
    const [manualStart, setManualStart] = useState(format(new Date(), 'dd/MM/yyyy'));
    const [manualEnd, setManualEnd] = useState(format(addDays(new Date(), 2), 'dd/MM/yyyy'));

    const [flexDuration, setFlexDuration] = useState('weekend');
    const [flexMonths, setFlexMonths] = useState([format(new Date(), 'yyyy-MM')]);

    // 4. STATE KHÁCH & THÚ CƯNG
    const [options, setOptions] = useState({ adult: 2, children: 0, room: 1, pet: 0 });
    const [hasPet, setHasPet] = useState(false);

    // 5. REFS
    const locationRef = useRef(null);
    const dateRef = useRef(null);
    const guestRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (locationRef.current && !locationRef.current.contains(event.target)) setOpenLocation(false);
            if (dateRef.current && !dateRef.current.contains(event.target)) setOpenDate(false);
            if (guestRef.current && !guestRef.current.contains(event.target)) setOpenGuest(false);
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Đồng bộ từ Lịch sang Ô nhập tay
    useEffect(() => {
        setManualStart(format(dateRange[0].startDate, 'dd/MM/yyyy'));
        setManualEnd(format(dateRange[0].endDate, 'dd/MM/yyyy'));
    }, [dateRange]);

    // 6. CÁC HÀM XỬ LÝ (HANDLERS)
    const handleOption = (name, operation) => {
        setOptions(prev => {
            const newValue = operation === 'i' ? prev[name] + 1 : prev[name] - 1;
            // Ràng buộc số lượng tối đa (ví dụ max 30 khách)
            if (newValue > 30) return prev;
            return { ...prev, [name]: newValue };
        });
    };

    const handlePetToggle = () => {
        const newHasPetState = !hasPet;
        setHasPet(newHasPetState);
        if (!newHasPetState) setOptions(prev => ({ ...prev, pet: 0 }));
        else setOptions(prev => ({ ...prev, pet: 1 }));
    };

    // Hàm xử lý nhập ngày bằng tay: Ràng buộc chỉ nhận số và format DD/MM/YYYY
    const handleManualDateChange = (e, type) => {
        let val = e.target.value.replace(/[^0-9]/g, ''); // Chỉ giữ lại số

        // Tự động chèn dấu /
        if (val.length > 2) val = val.substring(0, 2) + '/' + val.substring(2);
        if (val.length > 5) val = val.substring(0, 5) + '/' + val.substring(5, 9);

        if (type === 'start') setManualStart(val);
        else setManualEnd(val);

        // Nếu gõ đủ 10 ký tự, kiểm tra tính hợp lệ và cập nhật vào lịch
        if (val.length === 10) {
            const parsedDate = parse(val, 'dd/MM/yyyy', new Date());
            if (isValid(parsedDate)) {
                const currentRange = [...dateRange];
                if (type === 'start') currentRange[0].startDate = parsedDate;
                if (type === 'end') currentRange[0].endDate = Math.max(parsedDate, currentRange[0].endDate); // Đảm bảo end >= start
                setDateRange(currentRange);
            }
        }
    };

    const generateMonths = () => {
        const months = [];
        let current = new Date();
        for (let i = 0; i < 6; i++) {
            months.push(new Date(current.getFullYear(), current.getMonth() + i, 1));
        }
        return months;
    };

    const suggestedLocations = [
        { name: 'Lân cận', desc: 'Tìm xung quanh bạn', icon: '📍', color: 'bg-blue-50 text-blue-600' },
        { name: 'Thành phố Hồ Chí Minh', desc: 'Có các thắng cảnh như Chợ Bến Thành', icon: '🏙️', color: 'bg-teal-50 text-teal-600' },
        { name: 'Phước Hải', desc: 'Gần bạn', icon: '🏖️', color: 'bg-amber-50 text-amber-600' },
        { name: 'Thành phố Huế', desc: 'Có kiến trúc ấn tượng', icon: '🏛️', color: 'bg-rose-50 text-rose-600' },
        { name: 'Bangkok, Thái Lan', desc: 'Có cuộc sống về đêm náo nhiệt', icon: '🛕', color: 'bg-green-50 text-green-600' },
    ];

    return (
        <div className="w-full">
            {/* --- HERO SECTION --- */}
            <div className="bg-gradient-to-br from-teal-700 via-teal-600 to-cyan-600 pt-20 pb-32 px-6 rounded-b-[3rem] shadow-lg relative mx-2 md:mx-6 mt-4">
                <div className="max-w-4xl mx-auto text-center text-white">
                    <span className="bg-white/20 text-teal-50 px-4 py-1.5 rounded-full text-sm font-semibold tracking-wider backdrop-blur-sm mb-6 inline-block border border-white/30 shadow-sm">
                        💎 CHUẨN MỰC NGHỈ DƯỠNG MỚI
                    </span>
                    <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight drop-shadow-md">
                        Khởi đầu hành trình <br /> cùng 3TLBooking
                    </h1>
                    <p className="text-lg text-teal-50 opacity-90 font-medium">
                        Hàng ngàn không gian lưu trú sang trọng đang chờ đón bạn.
                    </p>
                </div>
            </div>

            {/* --- THANH TÌM KIẾM NỔI --- */}
            <div className="max-w-5xl mx-auto px-4 -mt-12 relative z-30">
                <div className="bg-white p-3 rounded-full shadow-2xl shadow-teal-900/10 flex flex-col md:flex-row items-center gap-2 border border-slate-100">

                    {/* CỘT 1: ĐỊA ĐIỂM */}
                    <div className="flex-1 w-full relative" ref={locationRef}>
                        <div
                            className="px-6 py-3 hover:bg-slate-50 rounded-full transition cursor-text flex items-center gap-3 focus-within:ring-2 focus-within:ring-teal-100"
                            onClick={() => { setOpenLocation(true); setOpenGuest(false); setOpenDate(false); }}
                        >
                            <span className="text-teal-500 text-2xl">📍</span>
                            <div className="flex flex-col w-full">
                                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Địa điểm</span>
                                <input
                                    type="text"
                                    value={searchLocation}
                                    onChange={(e) => setSearchLocation(e.target.value)}
                                    maxLength={50} // Ràng buộc độ dài
                                    placeholder="Bạn muốn đi đâu?"
                                    className="w-full outline-none text-slate-800 font-bold bg-transparent truncate placeholder-slate-300 text-base"
                                />
                            </div>
                        </div>

                        {openLocation && (
                            <div className="absolute top-20 left-0 w-[350px] bg-white border border-slate-100 rounded-[2rem] shadow-2xl p-6 z-50">
                                <div className="flex justify-between items-center mb-4">
                                    <p className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">Điểm đến được đề xuất</p>
                                    <button className="text-xs font-bold text-teal-600 hover:text-teal-700 bg-teal-50 px-3 py-1.5 rounded-lg flex items-center gap-1 transition">
                                        🗺️ Mở bản đồ
                                    </button>
                                </div>
                                <ul className="flex flex-col gap-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                                    {suggestedLocations.map((loc, idx) => (
                                        <li
                                            key={idx}
                                            className="flex items-center gap-4 hover:bg-slate-50 p-3 rounded-2xl cursor-pointer transition-colors border border-transparent hover:border-slate-100"
                                            onClick={() => { setSearchLocation(loc.name); setOpenLocation(false); }}
                                        >
                                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${loc.color}`}>
                                                {loc.icon}
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-slate-800">{loc.name}</p>
                                                <p className="text-xs text-slate-500 font-medium">{loc.desc}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>

                    <div className="hidden md:block w-px h-10 bg-slate-200"></div>

                    {/* CỘT 2: THỜI GIAN NHẬN/TRẢ PHÒNG */}
                    <div className="flex-[1.2] w-full relative" ref={dateRef}>
                        <div
                            className="px-6 py-3 hover:bg-slate-50 rounded-full transition cursor-pointer flex items-center gap-3 w-full"
                            onClick={() => { setOpenDate(!openDate); setOpenLocation(false); setOpenGuest(false); }}
                        >
                            <span className="text-teal-500 text-2xl">🗓️</span>
                            <div className="flex flex-col w-full">
                                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Thời gian</span>
                                <span className="text-slate-800 font-bold truncate text-base">
                                    {calendarMode === 'exact'
                                        ? `${format(dateRange[0].startDate, 'dd/MM')} - ${format(dateRange[0].endDate, 'dd/MM')}`
                                        : `${flexDuration === 'weekend' ? 'Cuối tuần' : flexDuration === 'week' ? '1 Tuần' : '1 Tháng'} ở ${flexMonths.length} tháng`
                                    }
                                </span>
                            </div>
                        </div>

                        {openDate && (
                            <div className="absolute top-20 left-1/2 -translate-x-1/2 md:translate-x-0 md:-left-10 w-[95vw] md:w-[700px] bg-white border border-slate-100 rounded-[2rem] shadow-2xl p-6 z-50">

                                {/* Thanh Switch Tabs */}
                                <div className="flex justify-center mb-6">
                                    <div className="bg-slate-100 p-1 rounded-full flex gap-1">
                                        <button
                                            onClick={() => setCalendarMode('exact')}
                                            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${calendarMode === 'exact' ? 'bg-white text-teal-600 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
                                        >
                                            Ngày chính xác
                                        </button>
                                        <button
                                            onClick={() => setCalendarMode('flexible')}
                                            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${calendarMode === 'flexible' ? 'bg-white text-teal-600 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
                                        >
                                            Ngày linh hoạt
                                        </button>
                                    </div>
                                </div>

                                <div className="flex justify-center">
                                    {calendarMode === 'exact' ? (
                                        <div className="w-full flex flex-col items-center">

                                            {/* --- CỤM Ô NHẬP TAY (MỀM MẠI + CÓ RÀNG BUỘC) --- */}
                                            <div className="flex w-full gap-4 mb-2 max-w-[500px]">
                                                <div className="flex-1 bg-slate-50 p-3 px-5 rounded-2xl border-2 border-transparent focus-within:border-teal-400 focus-within:bg-white focus-within:shadow-[0_0_15px_rgba(20,184,166,0.15)] transition-all cursor-text">
                                                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block mb-1">Nhận phòng</label>
                                                    <input
                                                        type="text"
                                                        value={manualStart}
                                                        onChange={(e) => handleManualDateChange(e, 'start')}
                                                        placeholder="DD/MM/YYYY"
                                                        maxLength={10}
                                                        className="w-full bg-transparent outline-none text-teal-700 font-bold text-lg"
                                                    />
                                                </div>
                                                <div className="flex-1 bg-slate-50 p-3 px-5 rounded-2xl border-2 border-transparent focus-within:border-teal-400 focus-within:bg-white focus-within:shadow-[0_0_15px_rgba(20,184,166,0.15)] transition-all cursor-text">
                                                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block mb-1">Trả phòng</label>
                                                    <input
                                                        type="text"
                                                        value={manualEnd}
                                                        onChange={(e) => handleManualDateChange(e, 'end')}
                                                        placeholder="DD/MM/YYYY"
                                                        maxLength={10}
                                                        className="w-full bg-transparent outline-none text-teal-700 font-bold text-lg"
                                                    />
                                                </div>
                                            </div>

                                            <div className="date-range-wrapper custom-calendar-theme">
                                                <DateRange
                                                    editableDateInputs={false} // Tắt ô nhập mặc định thô cứng
                                                    showDateDisplay={false} // Ẩn hoàn toàn header cũ
                                                    onChange={item => setDateRange([item.selection])}
                                                    moveRangeOnFirstSelection={false}
                                                    ranges={dateRange}
                                                    months={2}
                                                    direction="horizontal"
                                                    locale={vi}
                                                    rangeColors={['#0d9488']}
                                                    className="border-none"
                                                />
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="w-full max-w-lg flex flex-col items-center animate-fadeIn">
                                            <p className="font-extrabold text-slate-800 text-lg mb-4">Bạn muốn đi bao lâu?</p>
                                            <div className="flex gap-3 mb-10">
                                                {[
                                                    { id: 'weekend', label: 'Cuối tuần', icon: '🍸' },
                                                    { id: 'week', label: '1 Tuần', icon: '🎒' },
                                                    { id: 'month', label: '1 Tháng', icon: '🧳' }
                                                ].map(dur => (
                                                    <button
                                                        key={dur.id}
                                                        onClick={() => setFlexDuration(dur.id)}
                                                        className={`px-5 py-3 rounded-2xl font-bold text-sm border-2 transition-all flex items-center gap-2 ${flexDuration === dur.id ? 'border-teal-500 bg-teal-50 text-teal-700' : 'border-slate-200 text-slate-600 hover:border-teal-200'}`}
                                                    >
                                                        <span>{dur.icon}</span> {dur.label}
                                                    </button>
                                                ))}
                                            </div>

                                            <p className="font-extrabold text-slate-800 text-lg mb-4">Bạn muốn đi khi nào?</p>
                                            <div className="flex gap-4 overflow-x-auto w-full pb-4 custom-scrollbar snap-x">
                                                {generateMonths().map((d, idx) => {
                                                    const monthStr = format(d, 'yyyy-MM');
                                                    const isSelected = flexMonths.includes(monthStr);

                                                    return (
                                                        <div
                                                            key={idx}
                                                            onClick={() => {
                                                                setFlexMonths(prev =>
                                                                    prev.includes(monthStr)
                                                                        ? prev.filter(m => m !== monthStr)
                                                                        : [...prev, monthStr]
                                                                );
                                                            }}
                                                            className={`snap-center flex-shrink-0 w-28 h-32 rounded-3xl border-2 flex flex-col items-center justify-center cursor-pointer transition-all ${isSelected ? 'border-teal-500 bg-gradient-to-b from-teal-50 to-white shadow-lg shadow-teal-500/20' : 'border-slate-100 bg-white hover:border-teal-200 hover:shadow-md'}`}
                                                        >
                                                            <span className={`text-3xl mb-2 ${isSelected ? 'text-teal-500' : 'text-slate-300'}`}>📅</span>
                                                            <span className={`font-bold text-sm ${isSelected ? 'text-teal-700' : 'text-slate-600'}`}>Tháng {format(d, 'M')}</span>
                                                            <span className="text-xs text-slate-400">{format(d, 'yyyy')}</span>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="hidden md:block w-px h-10 bg-slate-200"></div>

                    {/* CỘT 3: CHỌN HÀNH KHÁCH */}
                    <div className="flex-[0.8] w-full relative" ref={guestRef}>
                        <div
                            className="px-6 py-3 hover:bg-slate-50 rounded-full transition cursor-pointer flex items-center gap-3 w-full"
                            onClick={() => { setOpenGuest(!openGuest); setOpenLocation(false); setOpenDate(false); }}
                        >
                            <span className="text-teal-500 text-2xl">👥</span>
                            <div className="flex flex-col w-full">
                                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Khách & Phòng</span>
                                <span className="text-slate-800 font-bold truncate text-base">
                                    {options.adult + options.children} Khách - {options.room} Phòng {options.pet > 0 ? `- ${options.pet} Thú cưng` : ''}
                                </span>
                            </div>
                        </div>

                        {openGuest && (
                            <div className="absolute top-20 right-0 w-[360px] bg-white border border-slate-200 rounded-[1.5rem] shadow-2xl p-6 z-50 text-slate-800 cursor-default">

                                {['adult', 'children', 'room'].map((type, idx) => (
                                    <div key={idx} className="flex justify-between items-center mb-4">
                                        <span className="font-bold text-[15px] text-slate-800">
                                            {type === 'adult' ? 'Người lớn' : type === 'children' ? 'Trẻ em' : 'Phòng'}
                                        </span>
                                        <div className="flex items-center border border-slate-300 rounded-md overflow-hidden">
                                            <button
                                                disabled={options[type] <= (type === 'children' ? 0 : 1)}
                                                onClick={() => handleOption(type, 'd')}
                                                className="w-10 h-10 flex items-center justify-center text-blue-500 text-xl disabled:text-slate-300 hover:bg-slate-50 transition-colors"
                                            >
                                                −
                                            </button>
                                            <span className="w-8 text-center text-[15px] font-medium">{options[type]}</span>
                                            <button
                                                disabled={options[type] >= 30} // Ràng buộc max 30
                                                onClick={() => handleOption(type, 'i')}
                                                className="w-10 h-10 flex items-center justify-center text-blue-500 text-xl disabled:text-slate-300 hover:bg-slate-50 transition-colors"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                ))}

                                <hr className="my-5 border-slate-200" />

                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-[15px] text-slate-800 font-medium">Mang thú cưng đi cùng</span>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            className="sr-only peer"
                                            checked={hasPet}
                                            onChange={handlePetToggle}
                                        />
                                        <div className="w-11 h-6 bg-slate-400 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
                                    </label>
                                </div>

                                {hasPet && (
                                    <div className="flex justify-between items-center mt-4 bg-teal-50/50 p-3 rounded-xl border border-teal-100 transition-all">
                                        <span className="font-bold text-[14px] text-slate-700">Số lượng thú cưng</span>
                                        <div className="flex items-center border border-slate-300 bg-white rounded-md overflow-hidden">
                                            <button
                                                disabled={options.pet <= 1}
                                                onClick={() => handleOption('pet', 'd')}
                                                className="w-9 h-9 flex items-center justify-center text-teal-600 text-xl disabled:text-slate-300 hover:bg-slate-50 transition-colors"
                                            >
                                                −
                                            </button>
                                            <span className="w-8 text-center text-[14px] font-medium">{options.pet}</span>
                                            <button
                                                disabled={options.pet >= 10} // Ràng buộc max 10
                                                onClick={() => handleOption('pet', 'i')}
                                                className="w-9 h-9 flex items-center justify-center text-teal-600 text-xl disabled:text-slate-300 hover:bg-slate-50 transition-colors"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                )}

                                <p className="text-xs text-slate-600 leading-relaxed mt-4 pt-4 border-t border-slate-200">
                                    Động vật trợ giúp không được xem là vật nuôi. <br />
                                    <a href="#" className="text-teal-600 hover:underline">Đọc thêm về chủ đề đi du lịch cùng động vật trợ giúp</a>
                                </p>

                                <button
                                    onClick={() => setOpenGuest(false)}
                                    className="w-full mt-6 py-2.5 bg-white border border-teal-600 text-teal-600 font-bold text-sm rounded-xl hover:bg-teal-50 transition-colors"
                                >
                                    Xong
                                </button>
                            </div>
                        )}
                    </div>

                    <button className="w-full md:w-auto bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white font-bold p-4 md:px-10 rounded-full shadow-lg shadow-teal-300/50 hover:shadow-teal-400/50 transition-all flex items-center justify-center gap-2 h-[56px] ml-1">
                        <span className="text-lg">🔍</span> <span className="md:hidden">Tìm kiếm</span>
                    </button>
                </div>
            </div>

            {/* --- MAIN CONTENT (Phần bên dưới giữ nguyên) --- */}
            <div className="max-w-7xl mx-auto px-6 mt-20 pb-16">
                <div className="mb-20">
                    <div className="flex justify-between items-end mb-8">
                        <div>
                            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 tracking-tight">Trải nghiệm theo phong cách riêng</h2>
                            <p className="text-slate-500 mt-2 text-sm md:text-base">Lựa chọn hoàn hảo để bạn tận hưởng những khoảnh khắc đáng nhớ</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { title: 'Nghỉ dưỡng ven biển', desc: 'Thư giãn cùng sóng vỗ', img: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=600&q=80' },
                            { title: 'Villa & Private Pool', desc: 'Không gian riêng tư trọn vẹn', img: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=600&q=80' },
                            { title: 'Căn hộ trung tâm', desc: 'Nhịp sống đô thị sôi động', img: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&q=80' },
                            { title: 'Glamping Mộc mạc', desc: 'Trải nghiệm xanh độc đáo', img: 'https://images.unsplash.com/photo-1533630654593-b222d5d44449?w=600&q=80' },
                        ].map((cat, idx) => (
                            <div key={idx} className="relative h-56 md:h-64 rounded-[2rem] overflow-hidden group cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300">
                                <img src={cat.img} alt={cat.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-700 ease-in-out" />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent"></div>
                                <div className="absolute bottom-0 left-0 p-6 w-full transform group-hover:-translate-y-2 transition duration-300">
                                    <h3 className="text-white font-bold text-xl md:text-2xl mb-1 leading-tight">{cat.title}</h3>
                                    <p className="text-white/80 text-sm font-medium">{cat.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;