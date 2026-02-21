import { useLoaderData } from "react-router-dom";
import { getUser } from "../data";

export function userLoader({ params }) {
  return getUser(params.id);
}

export default function UserDetails() {
  const user = useLoaderData();

  if (!user) return <p>User not found</p>;

  return (
    <div style={{ marginTop: 20 }}>
      <h3>{user.name}</h3>
      <p>Age: {user.age}</p>
    </div>
  );
}