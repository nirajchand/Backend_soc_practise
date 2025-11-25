import {z} from 'zod';
import { UserSchema } from '../type/user.type';

export const createUserDto = UserSchema.pick({id: true,username: true,email: true,name: true,age:true})
export type CreateUserDto = z.infer<typeof createUserDto>
export const updateUserDto = UserSchema.pick({username: true,email: true,name: true,age:true})
export type updateUserDto = z.infer<typeof updateUserDto>

