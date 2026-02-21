
import { reactive } from "react"; // React-ში უბრალოდ normal array useState ან context გამოვიყენებთ

// საწყისი მონაცემები
export let users = [
  { id: "1", name: "Giorgi", username: "giorgi123", email: "giorgi@mail.com" },
  { id: "2", name: "Nino", username: "nino22", email: "nino@mail.com" },
];

// GET all users
export function getUsers() {
  return users;
}

// GET single user
export function getUser(id) {
  return users.find(u => u.id === id);
}

// POST new user
export function addUser(user) {
  users.push(user);
}