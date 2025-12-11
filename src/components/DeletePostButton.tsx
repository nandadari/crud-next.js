"use client"

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface IProps {
    id: string;
}

export default function DeletePostButton({ id }: IProps) {
    const router = useRouter();
    const [isDeleting, setIsDeleting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleDelete = async () => {
        // Konfirmasi sebelum menghapus
        const confirmDelete = window.confirm('Apakah Anda yakin ingin menghapus postingan ini?');
        if (!confirmDelete) return;

        setIsDeleting(true);
        setError(null);

        try {
            const res = await fetch(`http://localhost:3000/posts/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!res.ok) {
                throw new Error('Gagal menghapus postingan');
            }

            // Refresh halaman untuk memperbarui daftar postingan
            window.location.href = '/posts';
        } catch (err) {
            console.error('Error deleting post:', err);
            setError('Gagal menghapus postingan. Silakan coba lagi.');
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <div className="relative">
            <button
                onClick={handleDelete}
                disabled={isDeleting}
                className={`bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors ${
                    isDeleting ? 'opacity-50 cursor-not-allowed' : ''
                }`}
            >
                {isDeleting ? 'Menghapus...' : 'Hapus'}
            </button>
            
            {error && (
                <p className="mt-2 text-sm text-red-600">{error}</p>
            )}
        </div>
    );
};