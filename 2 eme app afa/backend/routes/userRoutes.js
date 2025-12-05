import express from 'express';
import { registerUser, getAllUsers, deleteUser, updateUser, signInUser } from '../controllers/userController.js';

const router = express.Router();

router.post('/registration', registerUser);
router.post('/signin', signInUser);
router.get('/all', getAllUsers);
router.delete('/:id', deleteUser); 
router.put('/:id', updateUser);    

export default router;


