import { useEffect, useState } from "react"
import ErrorBox from "../ErrorBox"
import CommentsTable from "./CommentsTable"

const Comments = () => {
    const [allComments, setAllComments] = useState([])

    useEffect(() => {
        getAllComments()
    }, [])

    const getAllComments = () => {
        fetch('http://localhost:3000/api/comments/')
            .then(res => res.json())
            .then(data => setAllComments(data))
    }

    return (
        <>
            {
                allComments.length ? (
                <CommentsTable comments={allComments} getAllComments={getAllComments} />
                ) : (<ErrorBox msg="کامنتی"/>)
            }
        </>
    );
}
 
export default Comments;