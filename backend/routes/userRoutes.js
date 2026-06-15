const express = require('express');
const router = express.Router();

const {
  getUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser,
  uploadAvatar
} = require('../controllers/userController');

const { authenticate } = require('../middleware/auth');
const upload = require('../middleware/upload');
const { 
  createUserValidation, 
  updateUserValidation, 
  validate 
} = require('../middleware/validators/userValidator');

// Public routes
router.route('/')
  .get(getUsers)
  .post(createUserValidation, validate, createUser);

router.route('/:id')
  .get(getUser)

// Protected routes (Require JWT token)
// In a real app, you might want to protect PUT/DELETE, so we use authenticate here as an example
router.route('/:id')
  .put(authenticate, updateUserValidation, validate, updateUser)
  .delete(authenticate, deleteUser);

// Avatar upload route (Protected)
router.post('/:id/avatar', authenticate, upload.single('avatar'), uploadAvatar);

module.exports = router;
