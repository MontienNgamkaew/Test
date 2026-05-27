import axios from 'axios';

const SHEET_URL = 'https://script.google.com/macros/s/AKfycbyCYyBC3VRyxso9Hiz9r07XzisQ0AAr-2UDTPdkVApiLsLInZcGI-YvIUOeLnWIPziC/exec';

export const searchRequest = async (requestId) => {
  try {
    console.log('Searching for request:', requestId);
    const response = await axios.get(`${SHEET_URL}?id=${requestId}`);
    console.log('Raw response:', response.data);

    // ตรวจสอบว่ามีข้อมูลหรือไม่
    if (!response.data) {
      console.log('No data received');
      return null;
    }

    let requestData = response.data;

    // ถ้าข้อมูลเป็น string ให้แปลงเป็น object
    if (typeof requestData === 'string') {
      try {
        requestData = JSON.parse(requestData);
      } catch (e) {
        console.error('Failed to parse response data:', e);
        return null;
      }
    }

    // ตรวจสอบว่ามี status หรือไม่
    if (!requestData.status) {
      console.log('No status in response data');
      return null;
    }

    // แปลงสถานะเป็นตัวพิมพ์เล็กและตัดช่องว่าง
    const normalizedStatus = requestData.status.toLowerCase().trim();
    console.log('Normalized status:', normalizedStatus);

    // แปลงสถานะให้ตรงกับที่ต้องการแสดงผล
    const statusMapping = {
      // ภาษาอังกฤษ
      'received': 'received',
      'processing': 'processing',
      'completed': 'completed',
      'done': 'completed',
      'finished': 'completed',
      // ภาษาไทย
      'รับเรื่องแล้ว': 'received',
      'กำลังดำเนินการ': 'processing',
      'รอดำเนินการ': 'processing',
      'เสร็จสิ้น': 'completed',
      'เสร็จแล้ว': 'completed',
      'เสร็จสมบูรณ์': 'completed'
    };

    const mappedStatus = statusMapping[normalizedStatus] || 'unknown';
    console.log('Mapped status:', mappedStatus);

    return {
      ...requestData,
      status: mappedStatus
    };

  } catch (error) {
    console.error('Error fetching request:', error);
    if (error.response) {
      console.error('Error response:', error.response.data);
      console.error('Error status:', error.response.status);
    }
    return null;
  }
};