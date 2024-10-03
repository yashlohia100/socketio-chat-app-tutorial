import { connect } from 'mongoose';

const connectToMongoDB = async () => {
  try {
    await connect(process.env.DB_URI_LOCAL);
    console.log('Connected to MongoDB...');
  } catch (err) {
    console.error('Error connecting to MongoDB', err.message);
  }
};

export default connectToMongoDB;
