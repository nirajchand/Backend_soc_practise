import { Router } from "express";
import { UserController } from "../controllers/user.controller";

const router: Router = Router();
const userController: UserController = new UserController();
router.get('/',userController.getAllUser);
router.post('/',userController.createUser);
router.get('/:id',userController.getUserByID);
router.put('/:id',userController.updateUser);
router.delete('/:id',userController.deleteUser);



export default router;
