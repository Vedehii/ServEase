// Change 'bcryptjs' to 'bcrypt' if your project uses the full bcrypt library
import bcrypt from 'bcryptjs';

// --- Configuration ---
const plaintextPassword = 'admin@1234';
const saltRounds = 10; // **CRITICAL: Verify this number in your User Model file**

// --- Hashing Function ---
async function generateHash() {
    try {
        const hashedPassword = await bcrypt.hash(plaintextPassword, saltRounds);
        console.log('\n✅ COPY THIS HASHED PASSWORD:\n');
        console.log(hashedPassword);
        console.log('\n---------------------------------\n');
        process.exit();
    } catch (error) {
        console.error('Error generating hash:', error);
    }
}

generateHash();