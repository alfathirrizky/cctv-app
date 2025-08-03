import React from 'react';
import Sidebar from '../components/sidebar';
import { useNavigate } from 'react-router-dom';

function ReportPages() {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate('/form-report');
  };

  const data = [
    { id: '2023-10-01', lokasi: 'Barat', petugas: 'Petugas A', bukti: 'bukti1.jpg', jenis: 'Kecelakaan', pelapor: 'Warga A', status: 'Aktif' },
    { id: '2023-10-01', lokasi: 'Barat', petugas: 'Petugas A', bukti: 'bukti1.jpg', jenis: 'Kecelakaan', pelapor: 'Warga A', status: 'Aktif' },
    { id: '2023-10-01', lokasi: 'Barat', petugas: 'Petugas A', bukti: 'bukti1.jpg', jenis: 'Kecelakaan', pelapor: 'Warga A', status: 'Aktif' },
    { id: '2023-10-01', lokasi: 'Barat', petugas: 'Petugas A', bukti: 'bukti1.jpg', jenis: 'Kecelakaan', pelapor: 'Warga A', status: 'Aktif' },
    { id: '2023-10-01', lokasi: 'Barat', petugas: 'Petugas A', bukti: 'bukti1.jpg', jenis: 'Kecelakaan', pelapor: 'Warga A', status: 'Aktif' },
    { id: '2023-10-01', lokasi: 'Barat', petugas: 'Petugas A', bukti: 'bukti1.jpg', jenis: 'Kecelakaan', pelapor: 'Warga A', status: 'Aktif' },
    { id: '2023-10-01', lokasi: 'Barat', petugas: 'Petugas A', bukti: 'bukti1.jpg', jenis: 'Kecelakaan', pelapor: 'Warga A', status: 'Aktif' },
    { id: '2023-10-01', lokasi: 'Barat', petugas: 'Petugas A', bukti: 'bukti1.jpg', jenis: 'Kecelakaan', pelapor: 'Warga A', status: 'Aktif' },
    { id: '2023-10-01', lokasi: 'Barat', petugas: 'Petugas A', bukti: 'bukti1.jpg', jenis: 'Kecelakaan', pelapor: 'Warga A', status: 'Aktif' },
  ];

  return (
    <div className="flex">
      <div className="flex-1 p-6">
        <h1 className="text-3xl font-bold">Selamat Datang di Halaman Laporan</h1>
        <div className="action flex justify-end gap-2">
          <button className=" bg-red-600 hover:bg-red-600/70 font-semibold text-white px-4 py-2 rounded-lg mt-4">Hapus Laporan</button>
          <button className="bg-blue hover:bg-blue/70 font-semibold text-white px-4 py-2 rounded-lg mt-4" onClick={handleClick}>Tambah Laporan</button>
        </div>
          <table className="min-w-full border border-gray-300 rounded-lg mt-4">
            <thead className="bg-blue text-white">
              <tr>
                <th className="border border-gray-300 px-4 py-2 text-left">Tanggal</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Lokasi</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Petugas</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Bukti Kejadian</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Jenis Kejadian</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Pelapor</th>
                <th className="border border-gray-300 px-4 py-2 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row) => (
              <tr
                key={row.id}
                className="odd:bg-white even:bg-gray-50 border-t border-gray-300"
                >
                <td className="border border-gray-300 px-4 py-2">{row.id}</td>
                <td className="border border-gray-300 px-4 py-2">{row.lokasi}</td>
                <td className="border border-gray-300 px-4 py-2">{row.petugas}</td>
                <td className="border border-gray-300 px-4 py-2">{row.bukti}</td>
                <td className="border border-gray-300 px-4 py-2">{row.jenis}</td>
                <td className="border border-gray-300 px-4 py-2">{row.pelapor}</td>
                <td className="border border-gray-300 px-4 py-2">{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
      </div>
    </div>
  );
}

export default ReportPages;
