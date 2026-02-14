import React from 'react'
import UsersCard from './UsersCard'

function UsersList({users}) {
  return (
    <div className='cart'>
        {users.map((el)=><UsersCard el={el}/>)}
    </div>
  )
}

export default UsersList