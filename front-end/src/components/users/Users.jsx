import { useEffect, useState } from "react";
import ErrorBox from "../ErrorBox";
import UsersTable from "./UsersTable";

const Users = () => {

    const [allUsers, setAllUsers] = useState([])

    useEffect(() => {
        getAllUsers()
    }, [])

    const getAllUsers = () => {
        fetch('http://localhost:3000/api/users/')
            .then(res => res.json())
            .then(data => setAllUsers(data))
    }

    return (
        <>
            {
                allUsers.length ? (
                <UsersTable users={allUsers} getAllUsers={getAllUsers} />
                ) : (<ErrorBox msg="کاربری"/>)
            }
        </>
    );
}

export default Users;