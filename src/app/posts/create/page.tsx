import { redirect } from 'next/navigation';

interface IProps{
    searchParams: Promise<{
        [key: string]: string | string[] | undefined }>
}

export  default async function CreatePostPage(props: IProps) {
    const {error} = await props.searchParams;



//server action
async function handleCreate(formData: FormData) {
    "use server"
    const title = formData.get("title")?.toString() || "";
    const content = formData.get("content")?.toString() || "";  

    if(!title) redirect('/posts/create?error=Title is required');
    if(!content) redirect('/posts/create?error=Content is required');

    const res = await fetch('http://localhost:3000/posts', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, content }),
    });

    if (!res.ok) {
        throw new Error('Failed to create post');
    }else{
        redirect('/posts');
    }

}

    return (
        <div className="container mx-auto px-4 py-8 max-w-screen-xl">
            <div className="bg-white shadow-md rounded-lg p-8">
                <h1 className="text-2xl font-bold mb-6 text-center">Create Post Page</h1>
                {error && <p className="text-red-600 mb-5 text-center">{error}</p>}
                <form action={handleCreate} className="space-y-4">
                    <div className="flex flex-col">
                        <label className="font-medium" htmlFor="title">Title</label>
                        <input type="text" name="title" id="title" className="mt-1 block w-full rounded-md border-0 shadow-sm focus:ring-indigo-500 focus:border-indigo-500" />
                    </div>
                    <div className="flex flex-col">
                        <label className="font-medium" htmlFor="content">Content</label>
                        <textarea name="content" id="content" className="mt-1 block w-full rounded-md border-0 shadow-sm focus:ring-indigo-500 focus:border-indigo-500" rows={6}></textarea>
                    </div>
                    <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-md">Create Post</button>
                </form>
            </div>
        </div>
    )
}