import { useState } from 'react';
import { searchRequest } from './services/sheets';
import './App.css';

function App() {
  const [searchId, setSearchId] = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!searchId.trim()) {
      setError('กรุณากรอกเลขที่เอกสาร');
      setSearchResult(null);
      return;
    }

    setLoading(true);
    setError('');

    try {
      console.log('Searching for:', searchId.trim());
      const result = await searchRequest(searchId.trim());
      console.log('Search result:', result);

      if (result) {
        setSearchResult(result);
        setError('');
      } else {
        setError('ไม่พบข้อมูลคำร้อง กรุณาตรวจสอบเลขที่เอกสารอีกครั้ง');
        setSearchResult(null);
      }
    } catch (error) {
      console.error('Search error:', error);
      setError('เกิดข้อผิดพลาดในการค้นหา กรุณาลองใหม่อีกครั้ง');
      setSearchResult(null);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'received': return '✅';
      case 'processing': return '🔄';
      case 'completed': return '✔️';
      default: return '❓';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'received': return 'รับเรื่องแล้ว';
      case 'processing': return 'รอดำเนินการ';
      case 'completed': return 'เสร็จแล้ว พร้อมรับเอกสาร';
      case 'unknown': return 'ไม่พบข้อมูลสถานะ';
      default: return 'กรุณาติดต่อเจ้าหน้าที่';
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
 <nav className="bg-blue-600 text-white shadow-lg">
  <div className="container mx-auto px-4 py-3">
    <div className="flex items-center justify-between">
      <h1 className="text-xl font-bold">ระบบติดตามสถานะคำร้องออนไลน์ วิทยาลัยอาชีวศึกษาแพร่</h1>
      <div className="space-x-4">
      <button 
          onClick={() => window.location.href = '/'}
          className="bg-white text-blue-600 px-4 py-1 rounded-lg hover:bg-blue-50"
        >
          หน้าหลัก
        </button>
        {/* <button className="hover:text-blue-200">เข้าสู่ระบบ</button>
        <button className="bg-white text-blue-600 px-4 py-1 rounded-lg hover:bg-blue-50">ลงทะเบียน</button> */}
      </div>
    </div>
  </div>
</nav>

      <main className="container mx-auto px-4 py-8">
        {/* Search Section */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">ค้นหาสถานะคำร้อง</h2>
          <div className="max-w-md mx-auto">
            <div className="flex flex-col space-y-4">
              <input
                type="text"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                placeholder="เลขที่เอกสาร (ตัวอย่าง: RQ-0001)"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handleSearch}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                ค้นหา
              </button>
              {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            </div>
          </div>
        </div>

        {/* Search Result */}
        {searchResult && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-800">{searchResult.title}</h3>
              <span className="text-gray-500">เลขที่: {searchId}</span>
            </div>
            <div className="border-t pt-4">
              <div className="flex items-center space-x-3 mb-4">
                <span className="text-2xl">{getStatusIcon(searchResult.status)}</span>
                <span className="font-semibold text-lg">{getStatusText(searchResult.status)}</span>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                <div>
                  <p>วันที่ยื่นคำร้อง: {searchResult.requestDate}</p>
                </div>
                <div>
                  <p>อัพเดทล่าสุด: {searchResult.lastUpdate}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Status Guide */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">สถานะคำร้อง</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg">
              <div className="flex items-center space-x-3 mb-2">
                <span className="text-2xl">✅</span>
                <h4 className="font-semibold">รับเรื่องแล้ว</h4>
              </div>
              <p className="text-gray-600">เจ้าหน้าที่ได้รับคำร้องของคุณแล้ว</p>
            </div>
            <div className="p-4 border rounded-lg">
              <div className="flex items-center space-x-3 mb-2">
                <span className="text-2xl">🔄</span>
                <h4 className="font-semibold">รอดำเนินการ</h4>
              </div>
              <p className="text-gray-600">อยู่ระหว่างการพิจารณาและดำเนินการ</p>
            </div>
            <div className="p-4 border rounded-lg">
              <div className="flex items-center space-x-3 mb-2">
                <span className="text-2xl">✔️</span>
                <h4 className="font-semibold">เสร็จแล้ว</h4>
              </div>
              <p className="text-gray-600">ดำเนินการเสร็จสิ้น พร้อมรับเอกสาร</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-gray-800 text-white py-8 mt-auto">
  <div className="container mx-auto px-4">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div>
        <h3 className="text-lg font-semibold mb-4">เกี่ยวกับเรา</h3>
        <p className="text-gray-300">ระบบติดตามสถานะคำร้องออนไลน์ วิทยาลัยอาชีวศึกษาแพร่ ช่วยให้คุณติดตามสถานะเอกสารได้อย่างสะดวกและรวดเร็ว</p>
        <div className="flex items-center space-x-4 mt-4">
          <img src="/phrae-logo.png" alt="วิทยาลัยอาชีวศึกษาแพร่" className="h-16 w-auto" />
          <img src="/we-r-cheewa.png" alt="We R Cheewa" className="h-16 w-auto" />
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">ติดต่อเรา</h3>
        <ul className="text-gray-300 space-y-2">
          <li>โทรศัพท์: 054-511202</li>
          <li>ที่อยู่: วิทยาลัยอาชีวศึกษาแพร่ 116 ถนนช่อแฮ ตำบลในเวียง อำเภอเมือง จังหวัดแพร่ 54000</li>
        </ul>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">เวลาทำการ</h3>
        <ul className="text-gray-300 space-y-2">
          <li>วันจันทร์ - ศุกร์: 08:30 - 16:30 น.</li>
          <li>วันเสาร์ - อาทิตย์: ปิดทำการ</li>
          <li>วันหยุดนักขัตฤกษ์: ปิดทำการ</li>
        </ul>
      </div>
    </div>
    <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
      <p>&copy; {new Date().getFullYear()} ระบบติดตามสถานะคำร้องออนไลน์ วิทยาลัยอาชีวศึกษาแพร่. สงวนลิขสิทธิ์.</p>
    </div>
  </div>
</footer>
    </div>
  );
}

export default App;
