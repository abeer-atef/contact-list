import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';


dotenv.config();


const app = express();


app.use(cors({
  origin: 'http://localhost:4200', // the front-end url
  methods: ['GET'],
  allowedHeaders: ['Content-Type']
}));

mongoose
.connect(process.env.MONGODB_URI!).then(() => {
    console.log("connected successfully");
  })
  .catch((err) => {
    console.log("error in connection");
  });;



const contactSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String
});

const Contact = mongoose.model('Contact', contactSchema);


async function seedDatabase() {
  const count = await Contact.countDocuments();
  
  if (count === 0) {
    const contacts = [
      {
        name: 'John Doe',
        email: 'john.doe@example.com',
        phone: '+1 (555) 123-4567'
      },
      {
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        phone: '+1 (555) 234-5678'
      },
      {
        name: 'Bob Johnson',
        email: 'bob.johnson@example.com',
        phone: '+1 (555) 345-6789'
      },
      {
        name: 'Alice Williams',
        email: 'alice.williams@example.com',
        phone: '+1 (555) 456-7890'
      },
      {
        name: 'Charlie Brown',
        email: 'charlie.brown@example.com',
        phone: '+1 (555) 567-8901'
      }
    ];
    
    await Contact.insertMany(contacts);
    console.log('Database seeded with sample contacts');
  }
}

// Call seed function after connection
mongoose.connection.once('open', () => {
  seedDatabase();
});


app.get('/api/contacts', async (req, res) => {
  const contacts = await Contact.find();
  if (contacts.length === 0) {
    return res.status(404).json({ message: 'No contacts found' });
  }
  return res.json(contacts);
});

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});