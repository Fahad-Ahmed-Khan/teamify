/** @format */

import DotenvFlow from 'dotenv-flow';
import mongoose from 'mongoose';
import config from '../config/config';
import User from '../models/User';
import Idea from '../models/Idea';
import Applications from '../models/Applications';
import { Task } from '../models/Task';
import { Contract } from '../models/Contract';
import { Notification } from '../models/Notification';
import { Verification } from '../models/Verification';
import Chat from '../models/Chat';
import Announcement from '../models/Anouncement';

DotenvFlow.config();

const SEED_DOMAIN = '@teamify.demo';
const DEFAULT_PASSWORD = 'Password123';

const seedUsers = [
  {
    fullName: 'Admin User',
    email: `admin${SEED_DOMAIN}`,
    role: 'admin' as const,
    phoneNo: '+12025550101',
    bio: 'Platform administrator account for demo purposes.',
    skills: [] as string[],
    experience: 10,
    isVerified: true,
  },
  {
    fullName: 'Sarah Chen',
    email: `founder${SEED_DOMAIN}`,
    role: 'founder' as const,
    phoneNo: '+12025550102',
    bio: 'Serial entrepreneur building AI-powered productivity tools.',
    skills: ['product', 'marketing'],
    experience: 8,
    isVerified: true,
  },
  {
    fullName: 'James Okonkwo',
    email: `founder2${SEED_DOMAIN}`,
    role: 'founder' as const,
    phoneNo: '+12025550103',
    bio: 'Healthtech founder focused on accessible care solutions.',
    skills: ['product', 'finance'],
    experience: 6,
    isVerified: false,
  },
  {
    fullName: 'Alex Rivera',
    email: `skiller1${SEED_DOMAIN}`,
    role: 'skiller' as const,
    phoneNo: '+12025550104',
    bio: 'Full-stack developer with 5 years of React and Node.js experience.',
    skills: ['frontend', 'backend', 'fullstack'],
    experience: 5,
    isVerified: true,
  },
  {
    fullName: 'Priya Sharma',
    email: `skiller2${SEED_DOMAIN}`,
    role: 'skiller' as const,
    phoneNo: '+12025550105',
    bio: 'UI/UX designer passionate about clean, accessible interfaces.',
    skills: ['uiux', 'frontend', 'product'],
    experience: 4,
    isVerified: true,
  },
  {
    fullName: 'Marcus Lee',
    email: `skiller3${SEED_DOMAIN}`,
    role: 'skiller' as const,
    phoneNo: '+12025550106',
    bio: 'Data engineer specializing in ML pipelines and analytics.',
    skills: ['data', 'ai', 'backend'],
    experience: 7,
    isVerified: false,
  },
  {
    fullName: 'Emily Watson',
    email: `investor1${SEED_DOMAIN}`,
    role: 'investor' as const,
    phoneNo: '+12025550107',
    bio: 'Angel investor focused on early-stage SaaS and AI startups.',
    skills: ['finance', 'marketing'],
    experience: 12,
    isVerified: true,
  },
  {
    fullName: 'David Kim',
    email: `investor2${SEED_DOMAIN}`,
    role: 'investor' as const,
    phoneNo: '+12025550108',
    bio: 'VC partner interested in healthtech and sustainability ventures.',
    skills: ['finance', 'legal'],
    experience: 15,
    isVerified: true,
  },
];

const startupTemplates = [
  {
    title: 'FlowMind AI',
    tagline: 'Your AI co-pilot for deep work and focus',
    description:
      'FlowMind AI helps knowledge workers enter and maintain flow state using adaptive notifications, task batching, and AI-driven schedule optimization.',
    industry: 'ai' as const,
    stage: 'mvp' as const,
    targetMarket: 'Remote professionals and startup teams aged 25-45',
    competitiveAdvantage:
      'Proprietary focus-score algorithm trained on 10k+ work sessions',
    fundingRequired: 250000,
    equityOffered: 8,
    website: 'https://flowmind-demo.example.com',
    timeline: '6 months to public beta',
    collaborationTerms:
      'Equity-based collaboration with milestone vesting over 12 months',
    requiredSkills: ['frontend', 'backend', 'ai'] as const,
    status: 'published' as const,
    views: 142,
  },
  {
    title: 'GreenCart',
    tagline: 'Sustainable grocery delivery for urban households',
    description:
      'GreenCart connects consumers with local organic farms and zero-waste packaging for same-day grocery delivery in major cities.',
    industry: 'sustainability' as const,
    stage: 'prototype' as const,
    targetMarket: 'Eco-conscious urban families in tier-1 cities',
    competitiveAdvantage:
      'Carbon-neutral delivery fleet and farm-direct sourcing model',
    fundingRequired: 500000,
    equityOffered: 12,
    website: 'https://greencart-demo.example.com',
    timeline: '9 months to launch in 3 cities',
    collaborationTerms:
      'Revenue share for early team members until seed round closes',
    requiredSkills: ['mobile', 'marketing', 'backend'] as const,
    status: 'published' as const,
    views: 89,
  },
  {
    title: 'CareBridge',
    tagline: 'Telehealth platform for underserved communities',
    description:
      'CareBridge provides affordable virtual consultations, prescription delivery, and health literacy tools for rural and low-income patients.',
    industry: 'healthtech' as const,
    stage: 'idea' as const,
    targetMarket: 'Underserved communities in emerging markets',
    competitiveAdvantage:
      'Offline-first mobile app with local language support in 12 languages',
    fundingRequired: 750000,
    equityOffered: 15,
    timeline: '12 months to pilot in 2 regions',
    collaborationTerms: 'Standard equity vesting with 6-month cliff',
    requiredSkills: ['mobile', 'backend', 'uiux'] as const,
    status: 'published' as const,
    views: 56,
  },
  {
    title: 'EduSpark',
    tagline: 'Personalized learning paths powered by AI tutors',
    description:
      'EduSpark adapts curriculum in real time based on student performance, learning style, and engagement patterns.',
    industry: 'edtech' as const,
    stage: 'revenue' as const,
    targetMarket: 'K-12 students and homeschooling parents',
    competitiveAdvantage: 'Adaptive engine with 40% higher retention vs peers',
    fundingRequired: 100000,
    equityOffered: 5,
    website: 'https://eduspark-demo.example.com',
    timeline: '3 months to expand to 2 new subjects',
    collaborationTerms: 'Part-time contributors welcome with flexible hours',
    requiredSkills: ['frontend', 'ai', 'content'] as const,
    status: 'published' as const,
    views: 203,
  },
];

async function clearSeedData() {
  const seedUsers = await User.find({
    email: { $regex: SEED_DOMAIN.replace('.', '\\.') + '$' },
  }).select('_id');

  const seedUserIds = seedUsers.map((u) => u._id);

  if (seedUserIds.length === 0) {
    console.log('No existing seed data found.');
    return;
  }

  const seedStartups = await Idea.find({ founder: { $in: seedUserIds } }).select(
    '_id',
  );
  const seedStartupIds = seedStartups.map((s) => s._id);

  await Promise.all([
    Applications.deleteMany({
      $or: [
        { applicant: { $in: seedUserIds } },
        { startup: { $in: seedStartupIds } },
      ],
    }),
    Task.deleteMany({ startup: { $in: seedStartupIds } }),
    Contract.deleteMany({
      $or: [
        { founder: { $in: seedUserIds } },
        { skiller: { $in: seedUserIds } },
        { startupId: { $in: seedStartupIds } },
      ],
    }),
    Chat.deleteMany({ startupId: { $in: seedStartupIds } }),
    Announcement.deleteMany({ startup: { $in: seedStartupIds } }),
    Notification.deleteMany({ userId: { $in: seedUserIds.map(String) } }),
    Verification.deleteMany({ user: { $in: seedUserIds } }),
    Idea.deleteMany({ _id: { $in: seedStartupIds } }),
    User.deleteMany({ _id: { $in: seedUserIds } }),
  ]);

  console.log(`Cleared ${seedUserIds.length} seed users and related data.`);
}

export async function seedDatabase(options: { clear?: boolean } = {}) {
  if (options.clear) {
    await clearSeedData();
  }

  const existingCount = await User.countDocuments({
    email: { $regex: SEED_DOMAIN.replace('.', '\\.') + '$' },
  });

  if (existingCount > 0) {
    console.log(
      'Seed data already exists. Run with --clear to replace it.\n' +
        'Existing accounts use password: ' +
        DEFAULT_PASSWORD,
    );
    return { skipped: true };
  }

  const users = await User.create(
    seedUsers.map((user) => ({
      ...user,
      password: DEFAULT_PASSWORD,
      portfolio: `https://portfolio.example.com/${user.email.split('@')[0]}`,
      ratings: {
        totalRatings: user.role === 'skiller' ? 18 : 0,
        totalReviews: user.role === 'skiller' ? 6 : 0,
        averageRating: user.role === 'skiller' ? 4.5 : 0,
      },
    })),
  );

  const byEmail = Object.fromEntries(users.map((u) => [u.email, u]));
  const founder = byEmail[`founder${SEED_DOMAIN}`];
  const founder2 = byEmail[`founder2${SEED_DOMAIN}`];
  const skiller1 = byEmail[`skiller1${SEED_DOMAIN}`];
  const skiller2 = byEmail[`skiller2${SEED_DOMAIN}`];
  const skiller3 = byEmail[`skiller3${SEED_DOMAIN}`];
  const investor1 = byEmail[`investor1${SEED_DOMAIN}`];
  const investor2 = byEmail[`investor2${SEED_DOMAIN}`];
  const admin = byEmail[`admin${SEED_DOMAIN}`];

  const pitchDeckPlaceholder = {
    url: 'https://res.cloudinary.com/demo/raw/upload/sample.pdf',
    key: 'seed/pitchdeck/sample',
  };

  const startups = await Idea.create([
    { ...startupTemplates[0], founder: founder._id, pitchDeck: pitchDeckPlaceholder },
    { ...startupTemplates[1], founder: founder._id, pitchDeck: pitchDeckPlaceholder },
    { ...startupTemplates[2], founder: founder2._id, pitchDeck: pitchDeckPlaceholder },
    { ...startupTemplates[3], founder: founder2._id, pitchDeck: pitchDeckPlaceholder },
  ]);

  const [flowMind, greenCart, careBridge, eduSpark] = startups;

  await Idea.findByIdAndUpdate(flowMind._id, {
    teamMembers: [
      { user: skiller1._id, role: 'Lead Developer', equity: 2, joinedAt: new Date() },
      { user: skiller2._id, role: 'UI/UX Designer', equity: 1.5, joinedAt: new Date() },
    ],
  });

  await Idea.findByIdAndUpdate(eduSpark._id, {
    interestedUsers: [
      { user: investor1._id, role: 'Angel Investor', joinedAt: new Date() },
    ],
  });

  await Applications.create([
    {
      startup: flowMind._id,
      applicant: skiller3._id,
      applicantRole: 'skiller',
      status: 'pending',
      message: 'I have strong ML experience and would love to join FlowMind.',
    },
    {
      startup: greenCart._id,
      applicant: skiller1._id,
      applicantRole: 'skiller',
      status: 'pending',
      message: 'Interested in building the mobile app for GreenCart.',
    },
    {
      startup: careBridge._id,
      applicant: skiller2._id,
      applicantRole: 'skiller',
      status: 'accepted',
      message: 'Healthcare UX is my specialty — happy to contribute.',
    },
    {
      startup: careBridge._id,
      applicant: investor2._id,
      applicantRole: 'investor',
      status: 'pending',
      message: 'We invest in healthtech at seed stage.',
    },
    {
      startup: eduSpark._id,
      applicant: investor1._id,
      applicantRole: 'investor',
      status: 'accepted',
      message: 'Impressed by your retention metrics. Would like to discuss.',
    },
    {
      startup: greenCart._id,
      applicant: skiller3._id,
      applicantRole: 'skiller',
      status: 'rejected',
      message: 'Available for backend work part-time.',
    },
  ]);

  await Idea.findByIdAndUpdate(careBridge._id, {
    teamMembers: [
      { user: skiller2._id, role: 'Product Designer', joinedAt: new Date() },
    ],
  });

  await Task.create([
    {
      title: 'Build onboarding flow',
      description: 'Design and implement the first-run user experience',
      status: 'completed',
      priority: 'high',
      assignedTo: skiller1._id,
      createdBy: founder._id,
      startup: flowMind._id,
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
    {
      title: 'Integrate OpenAI API',
      description: 'Connect focus recommendations to GPT-4',
      status: 'in_progress',
      priority: 'high',
      assignedTo: skiller1._id,
      createdBy: founder._id,
      startup: flowMind._id,
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    },
    {
      title: 'Redesign dashboard',
      description: 'Refresh the analytics dashboard UI',
      status: 'todo',
      priority: 'medium',
      assignedTo: skiller2._id,
      createdBy: founder._id,
      startup: flowMind._id,
    },
    {
      title: 'User research interviews',
      description: 'Conduct 10 interviews with target users',
      status: 'in_progress',
      priority: 'medium',
      assignedTo: skiller2._id,
      createdBy: founder2._id,
      startup: careBridge._id,
    },
    {
      title: 'Wireframe mobile screens',
      description: 'Create wireframes for patient onboarding',
      status: 'todo',
      priority: 'low',
      assignedTo: skiller2._id,
      createdBy: founder2._id,
      startup: careBridge._id,
    },
  ]);

  await Contract.create([
    {
      templateType: 'equity',
      founder: founder._id,
      skiller: skiller1._id,
      startupId: flowMind._id,
      terms: { equityPercent: 2, vestingMonths: 12, ipClause: true },
      status: 'signed',
      founderSignedAt: new Date(),
      skillerSignedAt: new Date(),
    },
    {
      templateType: 'equity',
      founder: founder._id,
      skiller: skiller2._id,
      startupId: flowMind._id,
      terms: { equityPercent: 1.5, vestingMonths: 12, ipClause: true },
      status: 'pending',
    },
  ]);

  await Chat.create([
    {
      startupId: flowMind._id,
      senderId: founder._id,
      senderRole: 'founder',
      content: 'Welcome to the team! Let us kick off with a sync tomorrow.',
      messageType: 'text',
    },
    {
      startupId: flowMind._id,
      senderId: skiller1._id,
      senderRole: 'skiller',
      content: 'Sounds great — I will prepare the API integration plan.',
      messageType: 'text',
    },
    {
      startupId: flowMind._id,
      senderId: skiller2._id,
      senderRole: 'skiller',
      content: 'Sharing the updated dashboard mockups in Figma.',
      messageType: 'text',
    },
    {
      startupId: careBridge._id,
      senderId: founder2._id,
      senderRole: 'founder',
      content: 'Thanks for joining CareBridge! Excited to have you onboard.',
      messageType: 'text',
    },
  ]);

  await Announcement.create([
    {
      title: 'Sprint 3 Kickoff',
      description:
        'We are starting Sprint 3 focused on the AI recommendation engine. Standup daily at 10 AM UTC.',
      postedBy: founder._id,
      startup: flowMind._id,
    },
    {
      title: 'User Testing Session',
      description:
        'Join us Friday for live user testing of the new onboarding flow.',
      postedBy: founder2._id,
      startup: careBridge._id,
    },
  ]);

  await Notification.create([
    {
      userId: founder._id.toString(),
      message: 'Alex Rivera applied to join FlowMind AI',
      type: 'info',
      link: '/founder/dashboard/applications',
    },
    {
      userId: skiller3._id.toString(),
      message: 'Your application to GreenCart was reviewed',
      type: 'warning',
      link: '/skiller/applications',
    },
    {
      userId: skiller2._id.toString(),
      message: 'Your application to CareBridge was accepted!',
      type: 'success',
      link: '/skiller/collaboration',
    },
    {
      userId: investor1._id.toString(),
      message: 'Your interest in EduSpark was accepted',
      type: 'success',
      link: '/investor/dashboard/my-interest',
    },
  ]);

  await Verification.create([
    {
      user: founder._id,
      role: 'founder',
      document: {
        url: 'https://res.cloudinary.com/demo/image/upload/sample.jpg',
        key: 'seed/verification/founder',
      },
      status: 'approved',
      reviewedBy: admin._id,
      reviewedAt: new Date(),
    },
    {
      user: skiller3._id,
      role: 'skiller',
      document: {
        url: 'https://res.cloudinary.com/demo/image/upload/sample.jpg',
        key: 'seed/verification/skiller3',
      },
      status: 'pending',
    },
  ]);

  const accounts = seedUsers.map((u) => ({
    role: u.role,
    email: u.email,
    password: DEFAULT_PASSWORD,
  }));

  console.log('\n✅ Database seeded successfully!\n');
  console.log('Demo accounts (password for all: ' + DEFAULT_PASSWORD + '):\n');
  accounts.forEach(({ role, email }) => {
    console.log(`  ${role.padEnd(8)} → ${email}`);
  });
  console.log('\nCreated:');
  console.log(`  ${users.length} users`);
  console.log(`  ${startups.length} startups`);
  console.log(`  6 applications`);
  console.log(`  5 tasks`);
  console.log(`  2 contracts`);
  console.log(`  4 chat messages`);
  console.log(`  2 announcements`);
  console.log(`  4 notifications`);
  console.log(`  2 verifications\n`);

  return { skipped: false, accounts };
}

async function main() {
  const args = process.argv.slice(2);
  const shouldClear = args.includes('--clear');

  try {
    await mongoose.connect(config.DATABASE_URL);
    console.log('✅ Connected to MongoDB\n');

    await seedDatabase({ clear: shouldClear });
  } catch (error) {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
}

if (require.main === module) {
  main();
}
