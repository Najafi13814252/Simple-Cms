import { useState } from "react";
import DeleteModal from "../modals/DeleteModal";
import EditModal from "../modals/EditModal";

const UsersTable = ({ users, getAllUsers }) => {

    const [showDeleteModal, setShowDeletewModal] = useState(false)
    const [showEditModal, setShowEditModal] = useState(false)
    const [userID, setUserID] = useState(null)
    const [selectedUser, setSelectedUser] = useState(null)

    const deleteModalSubmitAction = () => {
        fetch(`http://localhost:3000/api/users/delete/${userID}`, {
            method: 'DELETE'
        }).then(res => res.json())
            .then(result => {
                setShowDeletewModal(false)
                getAllUsers()
            })
    }

    const updateUserInfos = (updatedUser) => {
        fetch(`http://localhost:3000/api/users/edit/${userID}`, {
            method: 'PUT',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedUser)
        }).then(res => res.json())
            .then(result => {
                setShowEditModal(false)
                getAllUsers()
            })
    }

    return ( 
        <>
            <div className="bg-white rounded-xl">
                <table className="w-full text-right">
                    <thead>
                        <tr className="border-b border-b-gray-300">
                            <td scope="col" className="px-12 py-3">نام و نام‌خانوادگی</td>
                            <td scope="col" className="px-12 py-3">نام کاربری</td>
                            <td scope="col" className="px-12 py-3">رمز عبور</td>
                            <td scope="col" className="px-12 py-3">ایمیل</td>
                            <td scope="col" className="px-12 py-3"></td>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr className="border-b border-b-gray-200" key={user.id}>
                                <td className="px-12 py-4">{user.fullname}</td>
                                <td className="px-12 py-4">{user.username}</td>
                                <td className="px-12 py-4">{user.password}</td>
                                <td className="px-12 py-4">{user.email}</td>
                                <td className="px-12 py-4">
                                    <div className="flex gap-1 justify-end">
                                        <button className="button px-6 py-2">جزئیات</button>
                                        <button className="button px-6 py-2" onClick={() => {
                                            setShowDeletewModal(true)
                                            setUserID(user.id)
                                        }}>حذف</button>
                                        <button className="button px-4 py-2" onClick={() => {
                                            setShowEditModal(true)
                                            setUserID(user.id)
                                            setSelectedUser(user)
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
                    onSubmit={updateUserInfos}
                    data={selectedUser}
                    fields={[
                        { name: "fullname", label: "نام و نام‌خانوادگی جدید را بنویسید" },
                        { name: "username", label: "نام کاربری جدید را بنویسید" },
                        { name: "password", label: "رمز عبور جدید را بنویسید" },
                        { name: "email", label: "ایمیل جدید را بنویسید" },
                        { name: "phone", label: "موبایل جدید را بنویسید" },
                        { name: "city", label: "شهر جدید را بنویسید" },
                        { name: "address", label: "آدرس جدید را بنویسید" },
                    ]} />
            )}
        </>
     );
}
 
export default UsersTable;