"use client";

import { useEffect, useState } from 'react';
import { redirect, useParams, useRouter } from 'next/navigation';
import { IPost } from '@/types/post';

export default function EditPostPage() {
    const[title, setTitle] =useState<string>("");
    const[content, setContent] = useState<string>("");
    const {id} = useParams<{id: string}>();

    //error handling 
    const [error, setError] = useState<string>("");

    useEffect(() => {
        fetchPost();
    },[]);
    const fetchPost = async () => {
        const res = await fetch(`http://localhost:3000/posts/${id}`);
        const post : IPost =  await res.json();

        setTitle (post.title);
        setContent (post.content);
    };

    //handle update data 
    const router = useRouter();

    const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if(!title) return setError("Title Is Required !!");
        if(!content) return setError("Content Is Required !!")

        const res = await fetch(`http://localhost:3000/posts/${id}`,
            {
                method: "PUT",
                headers: {
                    "Content-type": "application/json"
                },
                body: JSON.stringify({title, content})
            }
        );
        const data = await res.json();
        console.log(data,'<<<');

        redirect('/posts');

    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-screen-xl">
            <div className="bg-white shadow-md rounded-lg p-8">
                <h1 className="text-2xl font-bold mb-6 text-center">Edit Post</h1>
                {error && <p className="text-red-600 mb-5 text-center">{error}</p>}
                <form onSubmit={handleUpdate} className="space-y-4">
                    <div className="flex flex-col">
                        <label className="font-medium" htmlFor="title">Title</label>
                        <input 
                            type="text" 
                            name="title" 
                            id="title" 
                            className="mt-1 block w-full rounded-md border-0 shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="font-medium" htmlFor="content">Content</label>
                        <textarea 
                            name="content" 
                            id="content" 
                            className="mt-1 block w-full rounded-md border-0 shadow-sm focus:ring-indigo-500 focus:border-indigo-500" 
                            rows={6}
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                        ></textarea>
                    </div>
                    <div className="flex justify-end space-x-4 pt-4">
                        <button 
                            type="button" 
                            onClick={() => window.history.back()}
                            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit" 
                            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors"
                        >
                            Update Post
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}