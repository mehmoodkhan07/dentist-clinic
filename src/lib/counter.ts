import Counter from '@/models/Counter';
import { connectToDatabase } from '@/lib/mongodb';

export async function getNextSequenceValue(sequenceName: string): Promise<number> {
  await connectToDatabase();
  const sequenceDocument = await Counter.findOneAndUpdate(
    { id: sequenceName },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );
  return sequenceDocument.seq;
}
