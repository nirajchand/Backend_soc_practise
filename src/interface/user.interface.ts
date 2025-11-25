import { updateUserDto } from '../dtos/user.dtos'
import {UserDetails} from '../type/user.type'

export interface UserInterface{
    getAllUser(): UserDetails[],
    createUser(user: UserDetails): UserDetails,
    findUser(id: String): number,
    deleteUser(id: String): String, 
    getUserById(id: String): UserDetails | null,
    updateUser(id: String,user: UserDetails): UserDetails,
    getUserByEmail(email: String): UserDetails | null,
    getUserByUsername(username: String): UserDetails | null
    
}