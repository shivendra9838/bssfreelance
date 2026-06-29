import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
const MONGODB_URI = "mongodb://dada:dada9838@ac-javdy6o-shard-00-00.5noibns.mongodb.net:27017,ac-javdy6o-shard-00-01.5noibns.mongodb.net:27017,ac-javdy6o-shard-00-02.5noibns.mongodb.net:27017/?ssl=true&replicaSet=atlas-11zy3r-shard-0&authSource=admin&retryWrites=true&w=majority&appName=Cluster0";

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'admin' }
}, { timestamps: true });

const User = mongoose.models.User || mongoose.model('User', UserSchema);

async function setupAdmin() {
  try {
    await mongoose.connect(MONGODB_URI, { family: 4 });
    const existingAdmin = await User.findOne({ email: 'admin@example.com' });
    if (existingAdmin) {
      console.log('Admin user already exists. Email: admin@example.com');
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash('admin123', 10);
    const newAdmin = new User({
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'admin'
    });

    await newAdmin.save();
    console.log('Successfully created default admin! Email: admin@example.com, Password: admin123');
    process.exit(0);
  } catch (err) {
    console.error('Error creating admin:', err);
    process.exit(1);
  }
}

setupAdmin();
