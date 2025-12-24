interface UserListProps {
  users: string[];
}

const UserList = ({ users }: UserListProps) => {
  return (
    <>
      <div>
        <h2 className="text-xl font-bold mb-2">მომხმარებლები:</h2>
        <ul>
          {users.map((user: string, index: number) => (
            <li key={index} className="list-disc ml-5">{user}</li>
          ))}
        </ul>
      </div>
    </>
    
  );
};

export default UserList;