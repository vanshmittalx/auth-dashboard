"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const authController_1 = require("../controllers/authController");
const authMiddleware_1 = require("../middleware/authMiddleware");
const validationMiddleware_1 = require("../middleware/validationMiddleware");
const schemas_1 = require("../utils/schemas");
const router = express_1.default.Router();
router.post('/register', (0, validationMiddleware_1.validate)(schemas_1.registerSchema), authController_1.registerUser);
router.post('/login', (0, validationMiddleware_1.validate)(schemas_1.loginSchema), authController_1.loginUser);
router.get('/me', authMiddleware_1.protect, authController_1.getUserProfile);
exports.default = router;
