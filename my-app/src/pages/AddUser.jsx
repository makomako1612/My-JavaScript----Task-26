import { Form, redirect } from "react-router-dom";
import { addUser } from "../data";

export async function addUserAction({ request }) {
  const formData = await request.formData();
  const name = formData.get("name");
  const username = formData.get("username");
  const email = formData.get("email");

  // მყისიერი დამატება ადგილობრივ data.js-ში
  addUser({ id: Date.now().toString(), name, username, email });

  // Redirect Users Page-ზე
  return redirect("/users");
}

export default function AddUser() {
  return (
    <div>
      <h2>Add New User</h2>
      <Form method="post">
        <input type="text" name="name" placeholder="Name" required />
        <input type="text" name="username" placeholder="Username" required />
        <input type="email" name="email" placeholder="Email" required />
        <button type="submit">Add</button>
      </Form>
    </div>
  );
}