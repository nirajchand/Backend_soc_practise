import {Request, Response} from 'express'
import { createUserDto, updateUserDto } from '../dtos/user.dtos'
import { UserServices } from '../services/user.services';
import { UserDetails } from '../type/user.type';


let userService: UserServices = new UserServices();

export class UserController {

    createUser = (req: Request, res: Response) => {

        try{
            const userDataValidation = createUserDto.safeParse(req.body);
            if(!userDataValidation.success){
                return res.status(400).json({error: userDataValidation.error})
            }
            const { id, username, email, name, age } = userDataValidation.data;
            const newUser: UserDetails = userService.createUser({id, username, email, name, age });
            return res.status(201).json(newUser)

        }catch(error: Error | any){
            return res.status(400).send(error.message ?? "Something went wrong?")
        }

    }

    updateUser = (req: Request, res: Response) =>{
        try{
            const id = req.params.id;
            const userDataValidation = updateUserDto.safeParse(req.body);
            if(!userDataValidation.success){
                return res.status(400).json({error: userDataValidation.error})
            }
            const updateUser: UserDetails = userService.updateUser(id,userDataValidation.data)
            return res.status(201).json(updateUser);

        }catch(error: Error | any){
            return res.status(400).send(error.message ?? "something went wrong?")
        }
    }

    deleteUser = (req:Request, res: Response) => {
        try{
            const id = req.params.id;
            return res.status(201).json(userService.deleteUser(id));
        }catch(error: Error | any){
            return res.status(400).send(error.message ?? "something went wrong?")
        }
    }

    getAllUser = (req: Request, res: Response) => {
        try{
            return res.status(201).json(userService.getAllUser());
        }catch(error: Error | any){
            return res.status(400).send(error.message ?? "something went wrong?")
        }
    } 
    getUserByID = (req: Request, res: Response) => {
        try{
            const id = req.params.id;
            return res.status(201).json(userService.getUserById(id));
        }catch(error: Error | any){
            return res.status(400).send(error.message ?? "something went wrong?")
        }
    } 
}