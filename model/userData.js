const userModel = require("./userModel");

class UserData {
  constructor() {
    this._users = this.generateData();
  }

  set users(users) {
    this._users = users;
  }
  get users() {
    return this._users;
  }

  async getAllUsers() {
    return this._users;
  }

  async getUserByEmail(email) {
    return this._users.find((user) => user.email === email);
  }
  async getUserByID(id) {
    return this._users.find((user) => user.id === id);
  }

  async addUser(user) {
    console.log("Adding user:", user);
    console.log("Users are ");
    console.log(this._users);
    this._users.push(user);
  }

  async updateUser(email, updatedUser) {
    const index = this.users.findIndex((user) => user.email === email);
    if (index !== -1) {
      this._users[index] = updatedUser;
    }
  }

  async deleteUser(email) {
    this._users = this.users.filter((user) => user.email !== email);
  }

  static async findByEmail(email) {
    // Simulate a database call
    return this._users.find((user) => user.email === email);
  }

  static async create(userData) {
    // Simulate a database call
    this.addUser(
      new User(
        userData.User.id,
        userData.firstName,
        userData.lastName,
        userData.email,
        userData.password
      )
    );
  }

  generateData() {
    const admin = new userModel.User(
      "default",
      "John",
      "Doe",
      "jd@example.com",
      "jd_password"
    );
    admin.Role = "admin"; // Set role to admin
    return [
      admin,
      new userModel.User(
        "default",
        "Tony",
        "Beaumont",
        "tony@example.com",
        "ajb_password"
      ),
    ];
  }
}

const allUsers = new UserData();

module.exports = {
  UserData: UserData,
  allUsers: allUsers,
};
