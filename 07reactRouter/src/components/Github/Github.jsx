import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
    const data = useLoaderData();

    // const [data, setData] = useState([])
    // useEffect(() => {
    //     fetch("https://api.github.com/users/Satyakam-Gupta")
    //     .then(res => res.json())
    //     .then( data => {
    //         console.log(data);
    //         setData(data)
    //     })
    // }, [])
  return (
    <div className="bg-gray-200 p-6 rounded-lg shadow-lg text-3xl text-center mt-4 mb-4">
      Github Followers: {data.followers}
      <div class="flex items-center justify-center mt-6">
        <img
        className="rounded-full"
        src={data.avatar_url} alt="GitHub Profile Picture" width="300" />
      </div>
    </div>
  )
}

export default Github


export const githubInfoLoader = async () => {
    const response = fetch("https://api.github.com/users/Satyakam-Gupta")
    return response
}