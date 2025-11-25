import { id } from "zod/v4/locales";
import { UserInterface } from "../interface/user.interface";
import { UserDetails } from "../type/user.type";

// In-memory storage - 
let users: any[] = [
  { id: "user1", username: 'john_doe', email: 'john@example.com', name: 'John Doe', age: 30 },
  { id: "user2", username: 'jane_smith', email: 'jane@example.com', name: 'Jane Smith', age: 25 },
];


export class UserRepository implements UserInterface{

    getAllUser(): UserDetails[] {
        return users;
    }
    createUser(user: UserDetails): UserDetails{
        users.push(user);
        return user;
    }
    updateUser(id:String, user: UserDetails): UserDetails {
        const userIndex = this.findUser(id);
        users[userIndex] = user;
        return user;        
    }
    deleteUser(id:String): String {
        const user = this.findUser(id)
        users.splice(user,1)
        return `${id} is removed`
    }
    getUserById(id: String): UserDetails{
        const user = this.findUser(id)
        return users[user] || null;
    }
    findUser(id: String): number {
        return users.findIndex(u => u.id === id);    
    }

    getUserByEmail(email: String): UserDetails {
        return users.find(u => u.email === email) || null;
    }

    getUserByUsername(username: String): UserDetails {
        return users.find(u => u.username === username) || null;
    }

}


