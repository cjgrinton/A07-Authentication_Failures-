// lib/data.ts
export const users = [
    {
        id: "1",
        username: "admin",
        password: "password123", // VULNERABILITY: Use of weak, well-known password
        role: "administrator"
    }
];