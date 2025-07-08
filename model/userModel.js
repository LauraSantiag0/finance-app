class User {
  static nextId = 1;
  constructor(id, firstName, lastName, email, password) {
    console.log(`Creating user ${email} with ID: ${id}`);
    this.id = id === "default" ? User.generateId() : id;
    this.firstName = firstName;
    this.lastName = lastName;
    this.email = email;
    this.password = password;
    this.role = "user"; // Default role
    console.log(`Created user ${email} with ID: ${this.id}`);
  }

  static generateId() {
    return User.nextId++;
  }

  set Role(role) {
    this.role = role;
  }
  get Role() {
    return this.role;
  }
  get isAdmin() {
    return this.role === "admin";
  }

  get fullName() {
    return `${this.firstName} ${this.lastName}`;
  }
  toJSON() {
    return {
      id: this.id,
      firstName: this.firstName,
      lastName: this.lastName,
      email: this.email,
      role: this.role,
    };
  }
  static fromJSON(json) {
    return new User(
      json.id,
      json.firstName,
      json.lastName,
      json.email,
      json.password
    );
  }
}

module.exports = { User };
