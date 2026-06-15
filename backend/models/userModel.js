/**
 * Mock User Model (In-memory storage)
 * For a real application, replace this with a Mongoose schema (MongoDB)
 * or a Sequelize model (PostgreSQL/MySQL), etc.
 */

let users = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    password: 'hashed_password_1', // In reality, this would be hashed using bcrypt
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'hashed_password_2',
    createdAt: new Date().toISOString()
  }
];

class User {
  static async findAll() {
    return users.map(user => this._excludePassword(user));
  }

  static async findById(id) {
    const user = users.find(u => u.id === id);
    if (!user) return null;
    return this._excludePassword(user);
  }

  static async findByEmail(email) {
    return users.find(u => u.email === email);
  }

  static async create(userData) {
    const newUser = {
      id: Date.now().toString(), // Simple ID generation
      ...userData,
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    return this._excludePassword(newUser);
  }

  static async update(id, updateData) {
    const index = users.findIndex(u => u.id === id);
    if (index === -1) return null;

    users[index] = { ...users[index], ...updateData };
    return this._excludePassword(users[index]);
  }

  static async delete(id) {
    const index = users.findIndex(u => u.id === id);
    if (index === -1) return false;

    users.splice(index, 1);
    return true;
  }

  // Helper method to remove password before returning to client
  static _excludePassword(user) {
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
}

module.exports = User;
