import {IPost} from "../page";
import { notFound as errorPage } from "next/navigation";

interface IProps{
    params: Promise <{ id: string }>
}

export default async function PostDetailPage(props: IProps) {
    const {id} = await props.params;

//fetch API
    const res = await fetch(`http://localhost:3000/posts/${id}`);
    if (!res.ok) {
        errorPage();
    }

    const post: IPost = await res.json();

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-xl font-bold">{post.title}</h1>
            <div className="my-4">
                <p>{post.content}</p>
            </div>
        </div>
    )
}
