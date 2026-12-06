import express from "express";
import User from "./userModel.js";

const router = express.Router();

// ===== REGISTER =====
router.post("/register", async (req, res) => {
 try {
   const { username, email, password, role } = req.body;
   // ... (validation logic remains the same) ...

 const normalizedEmail = email.trim().toLowerCase();
 const trimmedPassword = password.trim();

 // ... (email/password validation) ...

 const exists = await User.findOne({ email: normalizedEmail });
 if (exists) {
   return res.status(409).json({ message: "Email already registered" });
 }

  const userRole = role || "user";

  const newUser = new User({
   username: username.trim(),
   email: normalizedEmail,
   password: trimmedPassword,
   role: userRole
  });

  await newUser.save();

   res.status(201).json({ message: `User registered successfully as ${userRole}` });
 } catch (err) {
   res.status(500).json({ error: "Registration failed", details: err.message });
 }
});

// ===== LOGIN =====
router.post("/login", async (req, res) => {
 try {
   const { email, password } = req.body;
   // ... (validation logic remains the same) ...

  const normalizedEmail = email.trim().toLowerCase();
  const trimmedPassword = password.trim();

  const user = await User.findOne({ email: normalizedEmail });

  // Comparing plaintext password for testing
  if (!user || user.password !== trimmedPassword) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  res.status(200).json({
   message: "Login successful",
   user: {
     id: user._id,
     username: user.username,
     email: user.email,
     role: user.role
   }
   });
 } catch (err) {
   res.status(500).json({ error: "Login failed", details: err.message });
 }
});

export default router;