import { useState } from "react"
import DeleteModal from "../modals/DeleteModal"
import EditModal from "../modals/EditModal"
import DetailModal from "../modals/DetailModal"

const CommentsTable = ({ comments, getAllComments }) => {

    const [showDeleteModal, setShowDeletewModal] = useState(false)
    const [showEditModal, setShowEditModal] = useState(false)
    const [showDetailModal, setShowDetailModal] = useState(false)
    const [commentBody, setCommentBody] = useState(null)
    const [commentID, setCommentID] = useState(null)
    const [selectedComment, setSelectedComment] = useState(null)

    const deleteModalSubmitAction = () => {
        fetch(`http://localhost:3000/api/comments/delete/${commentID}`, {
            method: 'DELETE'
        }).then(res => res.json())
            .then(result => {
                setShowDeletewModal(false)
                getAllComments()
            })
    }

    const updateCommentInfos = (updatedUser) => {
        fetch(`http://localhost:3000/api/comments/edit/${commentID}`, {
            method: 'PUT',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedUser)
        }).then(res => res.json())
            .then(result => {
                setShowEditModal(false)
                getAllComments()
            })
    }

    return (
        <>
            <div className="bg-white rounded-xl">
                <table className="w-full text-right">
                    <thead>
                        <tr className="border-b border-b-gray-300 whitespace-nowrap">
                            <td scope="col" className="px-12 py-3">اسم کاربر</td>
                            <td scope="col" className="px-12 py-3">محصول</td>
                            <td scope="col" className="px-12 py-3">کامنت</td>
                            <td scope="col" className="px-12 py-3">تاریخ</td>
                            <td scope="col" className="px-12 py-3">ساعت</td>
                            <td scope="col" className="px-12 py-3"></td>
                        </tr>
                    </thead>
                    <tbody>
                        {comments.map(comment => (
                            <tr className="border-b border-b-gray-200 whitespace-nowrap" key={comment.id}>
                                <td className="px-12 py-4">{comment.userID}</td>
                                <td className="px-12 py-4">{comment.productID}</td>
                                <td className="px-12 py-4">
                                    <button className="button px-4 py-2" onClick={() => {
                                        setShowDetailModal(true)
                                        setCommentBody(comment.body)
                                    }}>دیدن متن</button>
                                </td>
                                <td className="px-12 py-4">{comment.date}</td>
                                <td className="px-12 py-4">{comment.hour}</td>
                                <td className="px-12 py-4">
                                    <div className="flex gap-1 justify-end">
                                        <button className="button px-6 py-2" onClick={() => {
                                            setShowDeletewModal(true)
                                            setCommentID(comment.id)
                                        }}>حذف</button>
                                        <button className="button px-4 py-2" onClick={() => {
                                            setShowEditModal(true)
                                            setCommentID(comment.id)
                                            setSelectedComment(comment)
                                        }}>ویرایش</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {showDeleteModal && (
                <DeleteModal
                    cancelAction={() => setShowDeletewModal(false)}
                    submitAction={deleteModalSubmitAction} />
            )}
            {showEditModal && (
                <EditModal
                    onClose={() => setShowEditModal(false)}
                    onSubmit={updateCommentInfos}
                    data={selectedComment}
                    fields={[
                        { name: "body", label: "کامنت جدید را بنویسید" },
                    ]} />
            )}
            {showDetailModal && (
                <DetailModal
                    onClose={() => setShowDetailModal(false)}
                    commentBody={commentBody} />
            )}
        </>
    );
}

export default CommentsTable;