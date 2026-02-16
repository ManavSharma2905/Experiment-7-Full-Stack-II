import express from "express"
import auth from "../middleware/authMiddleware.js"
import * as controller from "../controllers/userController.js"

const router = express.Router()

router.post("/register", controller.register)
router.post("/login", controller.login)
router.get("/", auth, controller.getUsers)
router.put("/:id", auth, controller.updateUser)
router.delete("/:id", auth, controller.deleteUser)

export default router
