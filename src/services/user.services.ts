import { error } from "console";
import { CreateUserDto, updateUserDto } from "../dtos/user.dtos";
import { UserInterface } from "../interface/user.interface";
import { UserRepository } from "../repositories/user.repositories";
import { UserDetails } from "../type/user.type";


let userRepository: UserInterface = new UserRepository()
export class UserServices {
    createUser(userDto: CreateUserDto) : UserDetails{
        const newUser: UserDetails = {
            id: userDto.id,
            username: userDto.username,
            email: userDto.email,
            name: userDto.name,
            age: userDto.age
        }

        if (!newUser.id || !newUser.username || !newUser.email || !newUser.name) {
            throw new Error('Id, Username, email, and name are required' )
        }
  
        const existingUserById = userRepository.getUserById(newUser.id)
        if (existingUserById) {
            throw new Error('User ID already exists')
        }  

        const existingUserByEmail = userRepository.getUserByEmail(newUser.email);
        if (existingUserByEmail) {
            throw new Error('Email already exists')
        }
  
        const existingUserByUsername = userRepository.getUserByUsername(newUser.username);
        if (existingUserByUsername) {
            throw new Error('Username already exists')
        }

        return userRepository.createUser(newUser);
    }


    updateUser(id: string, detailsToUpdate: updateUserDto): UserDetails{
        
        const userIndex = userRepository.findUser(id)
        
        if (userIndex === -1) {
            throw new Error('User not found')
        }
  
  
        if (!detailsToUpdate.username || !detailsToUpdate.email || !detailsToUpdate.name) {
            throw new Error('Username, email, and name are required' )
        }
  
        const existingUserByEmail = userRepository.getUserByEmail(detailsToUpdate.email);
        if (existingUserByEmail) {
            throw new Error('Email already exists')
        }
  
        const existingUserByUsername = userRepository.getUserByUsername(detailsToUpdate.username);
        if (existingUserByUsername) {
            throw new Error('Username already exists')
        }

        const updatedUser: UserDetails = {
            id: id,
            ...detailsToUpdate
        }
        return userRepository.updateUser(id,updatedUser)
    }


    deleteUser(id: String) {
        const userIndex = userRepository.findUser(id);
        if (userIndex === -1) {
            throw new Error("User not found")
        }
        return userRepository.deleteUser(id);
    }

    getAllUser(){
        return userRepository.getAllUser()
    }

    getUserById(id: String){
        const user = userRepository.findUser(id)
        if (!user) {
            throw new Error('User not found' )
        }
        return userRepository.getUserById(id);
    }
}