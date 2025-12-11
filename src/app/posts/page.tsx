'use client';

import { useEffect, useState } from 'react';
import DeletePostButton from "@/components/DeletePostButton";
import SearchBar from "@/components/SearchBar";
import Link from "next/link";

export interface IPost {
    id: string;
    title: string;
    content: string;
}

async function fetchPosts() {
    const res = await fetch('http://localhost:3000/posts');
    if (!res.ok) {
        throw new Error('Failed to fetch posts');
    }
    return res.json();
}

export default function PostsPage() {
    const [posts, setPosts] = useState<IPost[]>([]);
    const [filteredPosts, setFilteredPosts] = useState<IPost[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadPosts = async () => {
            try {
                setIsLoading(true);
                const data = await fetchPosts();
                setPosts(data);
                setFilteredPosts(data);
            } catch (err) {
                setError('Gagal memuat data postingan');
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };

        loadPosts();
    }, []);

    useEffect(() => {
        if (searchQuery.trim() === '') {
            setFilteredPosts(posts);
        } else {
            const filtered = posts.filter(post => 
                post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                post.content.toLowerCase().includes(searchQuery.toLowerCase())
            );
            setFilteredPosts(filtered);
        }
    }, [searchQuery, posts]);

    return(
        <div className="container mx-auto px-4 py-8 ">
            <h1 className="text-2xl font-semibold text-center">Posts</h1>
            <div className="flex justify-between items-center mt-4">
                <form onSubmit={(e) => e.preventDefault()} className="flex-1 max-w-xl">
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Cari judul atau isi postingan..."
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </form>
                <Link 
                    href="/posts/create"
                    className="ml-4 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors whitespace-nowrap"
                >
                    Create Posts
                </Link>
            </div>
            
            {searchQuery && (
                <p className="text-sm text-gray-600 mt-5">
                    Menampilkan hasil untuk: <span className="font-medium">{searchQuery}</span>
                </p>
            )}
            
            {isLoading ? (
                <p className="text-center py-8">Memuat data...</p>
            ) : error ? (
                <p className="text-center py-8 text-red-500">{error}</p>
            ) : filteredPosts.length === 0 ? (
                <p className="text-center py-8 text-gray-500">
                    {searchQuery ? 'Tidak ada hasil yang cocok' : 'Belum ada postingan'}
                </p>
            ) : null}
            <div className="overflow-x-auto shadow-sm rounded-lg">
                <table className="w-full">
                    <thead>
                        <tr className="bg-gray-200">
                            <th className="px-4 py-2">Title</th>
                            <th className="px-4 py-2 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredPosts.map((post) => (
                            <tr key={post.id} className="border-t border-gray-200">
                                <td className="px-4 py-2">{post.title}</td>
                                <td className="px-4 py-2 flex justify-center">
                                    <Link href={`/posts/${post.id}`}
                                        className="bg-blue-200 text-gray-800 px-4 py-2 rounded-md mr-2">
                                        Detail
                                    </Link>
                                    <Link href={`/posts/${post.id}/edit`}
                                        className="bg-green-200 text-gray-800 px-4 py-2 rounded-md mr-2">
                                        Edit
                                    </Link>
                                    <DeletePostButton id={post.id} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}