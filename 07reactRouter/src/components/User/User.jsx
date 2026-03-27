import React from 'react'
import { useParams } from 'react-router-dom'

function User() {
    const { userId } = useParams()
    return (
        <div className="flex items-center justify-center h-screen bg-line-to-r from-indigo-500 to-purple-500 text-2xl font-bold text-white shadow-lg rounded-lg p-6 mb-4 mt-4">
            User: {userId}
        </div>
    )
}

export default User