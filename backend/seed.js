const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Task = require('./models/Task');

dotenv.config();

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Task.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const admin = await User.create({
      username: 'admin',
      email: 'admin@test.com',
      password: 'admin123',
      role: 'admin',
    });
    console.log('Admin user created');

    // Create regular user
    const user = await User.create({
      username: 'user',
      email: 'user@test.com',
      password: 'user123',
      role: 'user',
    });
    console.log('Regular user created');

    // Create sample tasks assigned to user
    const sampleTasks = [
      {
        title: 'Complete project documentation',
        description: 'Write comprehensive documentation for the project',
        priority: 'high',
        status: 'in-progress',
        dueDate: new Date('2025-11-05'),
        createdBy: admin._id,
        assignedTo: user._id,
      },
      {
        title: 'Review code pull requests',
        description: 'Review and merge pending pull requests',
        priority: 'medium',
        status: 'pending',
        dueDate: new Date('2025-11-03'),
        createdBy: admin._id,
        assignedTo: user._id,
      },
      {
        title: 'Team meeting preparation',
        description: 'Prepare slides for upcoming team meeting',
        priority: 'low',
        status: 'pending',
        dueDate: new Date('2025-11-10'),
        createdBy: admin._id,
        assignedTo: user._id,
      },
      {
        title: 'Bug fixes',
        description: 'Fix reported bugs in production',
        priority: 'high',
        status: 'completed',
        dueDate: new Date('2025-10-28'),
        createdBy: admin._id,
        assignedTo: user._id,
      },
      {
        title: 'Database optimization',
        description: 'Optimize database queries for better performance',
        priority: 'medium',
        status: 'in-progress',
        dueDate: new Date('2025-11-07'),
        createdBy: admin._id,
        assignedTo: user._id,
      },
    ];

    await Task.insertMany(sampleTasks);
    console.log('Sample tasks created');

    console.log('\n=== Database seeded successfully! ===');
    console.log('\nLogin credentials:');
    console.log('Admin: admin@test.com / admin123');
    console.log('User: user@test.com / user123');
    console.log('=====================================\n');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
