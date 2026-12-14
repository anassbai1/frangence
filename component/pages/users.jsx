
import React from 'react';
import users from '../data/users';

function Users() {
  return (
    <>
      <h1>Users</h1>

      {users.map((user) => (
        <div key={user.id}>
          <h2>{user.firstname}</h2>
          <p>{user.email}</p>
          <p>Age : {user.age}</p>
        </div>
      ))}
    </>
  );
}

export default Users;
