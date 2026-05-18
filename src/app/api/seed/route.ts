import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectToDatabase } from '@/lib/mongodb';
import User from '@/models/User';
import Doctor from '@/models/Doctor';
import Service from '@/models/Service';
import Blog from '@/models/Blog';
import Testimonial from '@/models/Testimonial';

export async function GET() {
  try {
    await connectToDatabase();

    // 1. Clear existing database collections to prevent duplicate seed loops
    await Promise.all([
      User.deleteMany({}),
      Doctor.deleteMany({}),
      Service.deleteMany({}),
      Blog.deleteMany({}),
      Testimonial.deleteMany({}),
    ]);

    // Generate salted credentials password hashes
    const salt = await bcrypt.genSalt(10);
    const adminPassword = await bcrypt.hash('admin123', salt);
    const patientPassword = await bcrypt.hash('patient123', salt);

    // 2. Seed administrative and patient users
    const [adminUser, patientUser] = await User.create([
      {
        name: 'Marsh Clinic Admin',
        email: 'admin@marshclinic.com',
        password: adminPassword,
        role: 'admin',
        provider: 'credentials',
        isActive: true,
        isVerified: true,
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80',
      },
      {
        name: 'Aisha Jamil',
        email: 'patient@marshclinic.com',
        password: patientPassword,
        role: 'patient',
        provider: 'credentials',
        isActive: true,
        isVerified: true,
        phone: '+92 333 9876543',
        gender: 'female',
        bloodGroup: 'B+',
        medicalHistory: ['Penicillin Allergy'],
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80',
      },
    ]);

    // 3. Seed certified Doctor specialists
    const seededDoctors = await Doctor.create([
      {
        name: 'Dr. Sarah Chiswick',
        slug: 'dr-sarah-chiswick',
        email: 'sarah@marshclinic.com',
        specialty: 'Cosmetic Dentist',
        department: 'Cosmetic Dentistry',
        description: 'Board certified aesthetic dental surgeon specializing in porcelain veneers, smile blueprint transformations, and microscopic endodontics.',
        consultationFee: 2000,
        avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400',
        availableDays: ['Monday', 'Tuesday', 'Wednesday'],
        availableTimes: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'],
        isActive: true,
        experience: 12,
        rating: 5.0,
        totalReviews: 142,
      },
      {
        name: 'Dr. Aaron Vance',
        slug: 'dr-aaron-vance',
        email: 'aaron@marshclinic.com',
        specialty: 'Orthodontist',
        department: 'Orthodontics',
        description: 'Advanced dental alignment specialist with over 8 years experience leading clinical Invisalign tray blueprints and jaw corrective therapies.',
        consultationFee: 2500,
        avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400',
        availableDays: ['Thursday', 'Friday'],
        availableTimes: ['10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM'],
        isActive: true,
        experience: 8,
        rating: 4.9,
        totalReviews: 98,
      },
      {
        name: 'Dr. Michelle Sterling',
        slug: 'dr-michelle-sterling',
        email: 'michelle@marshclinic.com',
        specialty: 'Pedodontist',
        department: 'Pediatric Dentistry',
        description: 'Gentle pediatric dental specialist focused on early childhood development, plaque screenings, and dental crowns restorations.',
        consultationFee: 1800,
        avatar: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?w=400',
        availableDays: ['Saturday', 'Sunday'],
        availableTimes: ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM'],
        isActive: true,
        experience: 10,
        rating: 5.0,
        totalReviews: 120,
      },
      {
        name: 'Dr. Kyle Geller',
        slug: 'dr-kyle-geller',
        email: 'kyle@marshclinic.com',
        specialty: 'Dentist',
        department: 'Restorative Dentistry',
        description: 'Microscopic restorative surgery specialist focusing on titanium dental implants anchors, root canal procedures, and clinical scaling.',
        consultationFee: 2200,
        avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400',
        availableDays: ['Monday', 'Thursday'],
        availableTimes: ['09:00 AM', '10:00 AM', '02:00 PM', '04:00 PM'],
        isActive: true,
        experience: 14,
        rating: 4.8,
        totalReviews: 87,
      },
    ]);

    // 4. Seed dental services packages
    const seededServices = await Service.create([
      {
        name: 'Cosmetic Dentistry',
        slug: 'cosmetic-dentistry',
        shortDescription: 'Enhance your natural smile aesthetics with advanced porcelain veneers and bonding.',
        description: 'Our cosmetic dentistry combines advanced Swiss dental aesthetics with biological safety. We specialize in porcelain veneers, teeth aligners, and aesthetic bonding to create a breathtaking natural smile blueprint.',
        icon: 'Sparkles',
        price: { from: 1500, to: 5000 },
        duration: '45 mins',
        isActive: true,
        order: 1,
      },
      {
        name: 'Teeth Whitening',
        slug: 'teeth-whitening',
        shortDescription: 'Achieve quick brightness changes with our clinically supervised laser bleaching protocols.',
        description: 'Our clinical teeth whitening delivers immediate, stunning brightness improvements. Utilizing premium dental laser accelerators and custom-fitted trays, we eliminate stains and discoloration without enamel degradation.',
        icon: 'Activity',
        price: { from: 1000, to: 3000 },
        duration: '30 mins',
        isActive: true,
        order: 2,
      },
      {
        name: 'Dental Implants',
        slug: 'dental-implants',
        shortDescription: 'Permanently restore missing teeth using premium Swiss titanium anchors and custom crowns.',
        description: 'Restore structural chewing power and visual completeness. We utilize state-of-the-art titanium implants anchors that integrate naturally with your jaw, topped with hand-crafted custom porcelain crowns matching your enamel.',
        icon: 'Shield',
        price: { from: 5000, to: 15000 },
        duration: '60 mins',
        isActive: true,
        order: 3,
      },
      {
        name: 'Root Canal Therapy',
        slug: 'root-canal-therapy',
        shortDescription: 'Save severely damaged or infected teeth with microscopic, painless endodontic therapy.',
        description: 'Microscopic endodontic therapy saves damaged tooth roots. Our painless root canal procedures clear out infections inside root segments, sealing them safely and reinforcing them with beautiful crowns.',
        icon: 'Heart',
        price: { from: 2000, to: 6000 },
        duration: '60 mins',
        isActive: true,
        order: 4,
      },
    ]);

    // 5. Seed news blogs
    const seededBlogs = await Blog.create([
      {
        title: '5 Crucial Steps To Ensure Lifelong Dental Hygiene',
        slug: 'crucial-steps-lifelong-dental-hygiene',
        excerpt: 'Discover the advanced mechanical cleaning tips, clinical scaling routines, and microscopic plaque detection fields designed by expert orthodontics.',
        content: 'Maintaining perfect dental health requires a combination of correct daily routines and clinical preventative checkups. This comprehensive guide covers plaque brushing angles, interdental flossing, and clinical scaling frequency.',
        coverImage: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=500',
        category: 'Tips',
        author: {
          name: 'Dr. Sarah Chiswick',
          avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=80',
        },
        isActive: true,
        isPublished: true,
        views: 324,
      },
    ]);

    // 6. Seed approved testimonials
    const seededTestimonials = await Testimonial.create([
      {
        patientName: 'Ayesha Malik',
        patientAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100',
        treatment: 'Teeth Whitening',
        rating: 5,
        review: 'I had an absolutely amazing laser whitening session at MarshClinic. The results are incredibly bright, and the procedure was completely pain-free. The clinic design feels like a luxury resort!',
        isApproved: true,
      },
      {
        patientName: 'Zainab Siddiqui',
        patientAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
        treatment: 'Invisalign Alignment',
        rating: 5,
        review: 'Their clear alignment mapping is extremely advanced! The 3D printing simulation of my jaw alignment was fascinating. The clinic is highly modern, and the doctors are exceptionally professional.',
        isApproved: true,
      },
    ]);

    return NextResponse.json({
      message: 'Database seeded successfully!',
      users: 2,
      doctors: seededDoctors.length,
      services: seededServices.length,
      blogs: seededBlogs.length,
      testimonials: seededTestimonials.length,
    }, { status: 200 });

  } catch (error: any) {
    console.error('Database Seed API Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
