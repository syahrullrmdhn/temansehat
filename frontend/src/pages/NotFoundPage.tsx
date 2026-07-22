import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div
      className="d-flex flex-column align-items-center justify-content-center text-center"
      style={{ minHeight: '100vh' }}
    >
      <div
        style={{
          fontSize: '6rem',
          fontWeight: 800,
          color: '#1E45FB',
          lineHeight: 1,
        }}
      >
        404
      </div>
      <h1 className="mb-3 fw-bold">Halaman Tidak Ditemukan</h1>
      <p className="text-muted mb-4" style={{ maxWidth: 400 }}>
        Halaman yang Anda cari tidak tersedia atau telah dipindahkan.
      </p>
      <Link to="/" className="btn btn-primary px-4 py-2 fw-bold">
        Kembali ke Beranda
      </Link>
    </div>
  );
}
