import { CalendarClock, UploadCloud, TrendingUp, Repeat2, ListOrdered, Sparkles } from 'lucide-react';

const features = [
  {
    id: 1,
    title: 'Smart Scheduling',
    description:
      'AI builds a full weekly posting queue in seconds, matching your cadence and niche with the right content mix for every platform.',
    icon: CalendarClock,
    image: '/images/features/smart-scheduling.jpg',
  },
  {
    id: 2,
    title: 'Auto-Publish',
    description:
      'Connect your accounts once and posts go live automatically at their scheduled time — no manual copy-pasting between apps.',
    icon: UploadCloud,
    image: '/images/features/auto-publish.jpg',
  },
  {
    id: 3,
    title: 'Growth Insights',
    description:
      'See which content angles, platforms, and time slots are driving the most reach and followers, updated as your queue runs.',
    icon: TrendingUp,
    image: '/images/features/growth-insights.jpg',
  },
  {
    id: 4,
    title: 'Cross-Post',
    description:
      'Adapt one idea into platform-native formats for Instagram, TikTok, X, LinkedIn, and Facebook without rewriting from scratch.',
    icon: Repeat2,
    image: '/images/features/cross-post.jpg',
  },
  {
    id: 5,
    title: 'Content Queue',
    description:
      'Drag, reorder, and refill your queue days in advance so every channel always has something ready to publish.',
    icon: ListOrdered,
    image: '/images/features/content-queue.jpg',
  },
  {
    id: 6,
    title: 'Best-Time AI',
    description:
      'AI learns when your specific audience is most active on each platform and slots posts into those windows automatically.',
    icon: Sparkles,
    image: '/images/features/best-time-ai.jpg',
  },
];

export default features;
