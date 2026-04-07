import { Request, Response } from "express";
import { UserModel } from "../models/user.model";

const VALID_ROLES = ["Admin", "User"];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function parseId(raw: string): number | null {
  const id = parseInt(raw);
  return isNaN(id) ? null : id;
}

function validateUserBody(body: { name?: string; email?: string; role?: string }) {
  const { name, email, role } = body;

  if (!name || !email || !role) {
    return "Name, email, and role are required";
  }
  if (!VALID_ROLES.includes(role)) {
    return "Role must be Admin or User";
  }
  if (!EMAIL_REGEX.test(email)) {
    return "Invalid email format";
  }
  return null;
}

export class UserController {
  // GET /api/users
  static async getAll(req: Request, res: Response) {
    try {
      const {
        search = "",
        page = "1",
        limit = "10",
      } = req.query as Record<string, string>;

      const pageNum = Math.max(1, parseInt(page));
      const limitNum = Math.max(1, Math.min(100, parseInt(limit)));

      const result = await UserModel.findAll({
        search,
        page: pageNum,
        limit: limitNum,
      });

      res.json(result);
    } catch (error) {
      console.error("Error fetching users:", error);
      res.status(500).json({ error: "Failed to fetch users" });
    }
  }

  // GET /api/users/:id
  static async getById(req: Request, res: Response) {
    try {
      const id = parseId(req.params.id);
      if (!id) {
        res.status(400).json({ error: "Invalid user ID" });
        return;
      }

      const user = await UserModel.findById(id);
      if (!user) {
        res.status(404).json({ error: "User not found" });
        return;
      }

      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ error: "Failed to fetch user" });
    }
  }

  // POST /api/users
  static async create(req: Request, res: Response) {
    try {
      const validationError = validateUserBody(req.body);
      if (validationError) {
        res.status(400).json({ error: validationError });
        return;
      }

      const { name, email, role } = req.body;

      const existing = await UserModel.findByEmail(email.trim().toLowerCase());
      if (existing) {
        res.status(409).json({ error: "A user with this email already exists" });
        return;
      }

      const user = await UserModel.create({ name, email, role });
      res.status(201).json(user);
    } catch (error) {
      console.error("Error creating user:", error);
      res.status(500).json({ error: "Failed to create user" });
    }
  }

  // PUT /api/users/:id
  static async update(req: Request, res: Response) {
    try {
      const id = parseId(req.params.id);
      if (!id) {
        res.status(400).json({ error: "Invalid user ID" });
        return;
      }

      const validationError = validateUserBody(req.body);
      if (validationError) {
        res.status(400).json({ error: validationError });
        return;
      }

      const { name, email, role } = req.body;

      const existing = await UserModel.findById(id);
      if (!existing) {
        res.status(404).json({ error: "User not found" });
        return;
      }

      const emailConflict = await UserModel.findByEmailExcluding(
        email.trim().toLowerCase(),
        id
      );
      if (emailConflict) {
        res.status(409).json({ error: "A user with this email already exists" });
        return;
      }

      const user = await UserModel.update(id, { name, email, role });
      res.json(user);
    } catch (error) {
      console.error("Error updating user:", error);
      res.status(500).json({ error: "Failed to update user" });
    }
  }

  // DELETE /api/users/:id
  static async delete(req: Request, res: Response) {
    try {
      const id = parseId(req.params.id);
      if (!id) {
        res.status(400).json({ error: "Invalid user ID" });
        return;
      }

      const existing = await UserModel.findById(id);
      if (!existing) {
        res.status(404).json({ error: "User not found" });
        return;
      }

      await UserModel.delete(id);
      res.json({ message: "User deleted successfully" });
    } catch (error) {
      console.error("Error deleting user:", error);
      res.status(500).json({ error: "Failed to delete user" });
    }
  }
}
