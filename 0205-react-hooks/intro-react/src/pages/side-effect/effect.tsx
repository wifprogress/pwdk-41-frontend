import { useEffect, useState } from "react";

export default function SideEffectPage() {
  const [users, setUsers] = useState<any[]>([]);

  const onFetchUsers = async () => {
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await res?.json();
      console.log(data);
      setUsers(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    console.log("useEffect");
    onFetchUsers();
  }, []);

  // Conditional Rendering
  if (users.length === 0)
    return (
      <div>
        Loading <p>Tunggu</p>
      </div>
    );

  return (
    <>
      {console.log("Rendering element")}
      <h1>Side Effect</h1>
      {users?.map((user, index) => {
        return (
          <div className="border border-black">
            <p>{user?.name}</p>
            <p>{user?.address?.street}</p>
          </div>
        );
      })}
    </>
  );
}
    