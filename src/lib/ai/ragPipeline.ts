import mongoose from 'mongoose';
import KnowledgeDoc from '@/models/KnowledgeDoc';

/**
 * Perform keyword-based text scoring on clinic knowledge base documents
 * to provide a robust, zero-dependency local RAG query engine.
 */
export async function searchKnowledgeBase(query: string): Promise<string> {
  try {
    // Ensure we are connected to Mongoose
    if (mongoose.connection.readyState !== 1) {
      return 'Clinic database offline. General scheduling only available.';
    }

    // Auto-seed some basic clinical knowledge articles if database is empty
    const count = await KnowledgeDoc.countDocuments();
    if (count === 0) {
      await seedBaseKnowledge();
    }

    // Search keywords split
    const keywords = query.toLowerCase().split(/\s+/).filter(k => k.length > 2);
    if (keywords.length === 0) {
      keywords.push(query.toLowerCase());
    }

    // Retrieve active documents
    const docs = await KnowledgeDoc.find({});
    
    // Score documents by keyword hits in title and content
    const scoredDocs = docs.map((doc) => {
      let score = 0;
      const titleLower = doc.title.toLowerCase();
      const contentLower = doc.content.toLowerCase();

      keywords.forEach((keyword) => {
        if (titleLower.includes(keyword)) score += 10;
        
        // Count content occurrences
        const regex = new RegExp(keyword.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&'), 'gi');
        const matches = contentLower.match(regex);
        if (matches) {
          score += matches.length * 2;
        }
      });

      return { doc, score };
    });

    // Sort by highest score first
    scoredDocs.sort((a, b) => b.score - a.score);

    // Filter relevant hits (score > 0) and take top 2 context documents
    const relevantHits = scoredDocs.filter(item => item.score > 0);
    if (relevantHits.length === 0) {
      return `No specific articles matching "${query}" found in the clinic database. Guide the patient using standard clinic guidelines or recommend an intake appointment with Dr. Sarah Chiswick.`;
    }

    // Increment queried count and join content
    const contextLines = await Promise.all(
      relevantHits.slice(0, 2).map(async (item) => {
        item.doc.timesQueried = (item.doc.timesQueried || 0) + 1;
        await item.doc.save();
        return `[Source: ${item.doc.title} (${item.doc.category})]\n${item.doc.content}`;
      })
    );

    return contextLines.join('\n\n');
  } catch (err) {
    console.error('RAG pipeline search failure:', err);
    return 'Error executing clinical search pipeline. Advise patient that details are currently being updated by human staff.';
  }
}

async function seedBaseKnowledge() {
  const seedDocs = [
    {
      title: 'General Clinical Operations and Working Hours',
      category: 'Clinic Info',
      content: 'Marsh Clinic is located at 12 Clifton Road, Block 5, Clifton, Karachi. Working hours: Monday to Saturday from 09:00 AM to 06:00 PM. The clinic is closed on Sundays. Contact phone and WhatsApp emergency coordination: +92 21 3456 7890.',
      tags: ['hours', 'address', 'location', 'phone', 'sunday']
    },
    {
      title: 'Cosmetic Dentistry Veneers and Price Guides',
      category: 'Pricing',
      content: 'Porcelain veneers and E-Max ceramic overlays pricing ranges from PKR 15,000 to PKR 35,000 per tooth depending on complexity and material density. Standard teeth whitening chemical bleach sessions range from PKR 15,000 to PKR 25,000 for a full professional course.',
      tags: ['veneers', 'pricing', 'whitening', 'cost', 'porcelain']
    },
    {
      title: 'Biocompatible Dental Implants Pricing and Guidelines',
      category: 'Pricing',
      content: 'Grade 5 surgical titanium and zirconia root implants range from PKR 85,000 to PKR 150,000 per root, excluding the crown overlay restoration. Clear aligners for orthodontic correction range from PKR 120,000 to PKR 250,000 depending on staged sequences (6 to 18 months course).',
      tags: ['implants', 'pricing', 'aligners', 'orthodontics', 'zirconia']
    },
    {
      title: 'Post-Extraction Care and Pain Management',
      category: 'Aftercare',
      content: 'Following tooth extraction: 1. Keep the sterile gauze pad firmly in place for 45 minutes to promote clotting. 2. Do not spit, suck through a straw, or smoke for 24 hours to prevent dry sockets. 3. Avoid hard or extremely hot foods. 4. Use cold ice packs externally to manage minor swelling.',
      tags: ['extraction', 'aftercare', 'pain', 'dry socket', 'swelling']
    },
    {
      title: 'Marsh Clinic Cancellation and Rescheduling Policy',
      category: 'Policies',
      content: 'Patients can cancel or reschedule appointments up to 2 hours before the scheduled slot. Cancellations within 2 hours are subject to a nominal late fee of PKR 1,000. Rescheduling can be initiated through the patient dashboard or by calling support at +92 21 3456 7890.',
      tags: ['cancel', 'policy', 'reschedule', 'late fee', 'appointment']
    }
  ];

  await KnowledgeDoc.insertMany(seedDocs);
}
