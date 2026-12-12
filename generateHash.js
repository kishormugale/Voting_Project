const bcrypt = require('bcryptjs');
const password = 'adminpassword';  // User's plain text password

// Hash the password before saving it to the database
const hashedPassword = bcrypt.hashSync(password, 10);  // 10 is the salt rounds
console.log('Hashed Password:', hashedPassword);  // Save this value in the database
