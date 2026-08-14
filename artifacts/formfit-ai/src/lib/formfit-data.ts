export type Exercise = {
  id: string;
  name: string;
  category: string;
  muscle: string;
  level: string;
  equipment: string;
  duration: string;
  cue: string;
  description: string;
  sets: string;
  imageTone: string;
};

export const profile = {
  name: 'Alex Morgan',
  firstName: 'Alex',
  initials: 'AM',
  goal: 'Build lean muscle',
  level: 'Intermediate',
  days: 5,
  minutes: 60,
  diet: 'High-protein · non-vegetarian',
  streak: 12,
  weight: '78.4 kg',
  height: '181 cm',
  joined: '12 weeks ago',
};

export const navItems = [
  { href: '/dashboard', label: 'Today', icon: 'LayoutDashboard' },
  { href: '/my-plan', label: 'My plan', icon: 'CalendarDays' },
  { href: '/workouts', label: 'Workouts', icon: 'Dumbbell' },
  { href: '/exercise-library', label: 'Exercise library', icon: 'BookOpen' },
  { href: '/ai-coach', label: 'AI Form Coach', icon: 'ScanLine', accent: true },
  { href: '/muscles', label: 'Muscles', icon: 'Accessibility' },
  { href: '/nutrition', label: 'Nutrition', icon: 'Utensils' },
  { href: '/progress', label: 'Progress', icon: 'ChartNoAxesCombined' },
];

export const workouts = [
  { id: 'upper-strength', day: 'MON', title: 'Upper strength', focus: 'Chest · back · shoulders', duration: '58 min', volume: '6.8k kg', status: 'complete', color: '#baff45' },
  { id: 'lower-power', day: 'TUE', title: 'Lower power', focus: 'Quads · glutes · calves', duration: '62 min', volume: '8.4k kg', status: 'complete', color: '#7fe7d6' },
  { id: 'conditioning', day: 'WED', title: 'Engine room', focus: 'Conditioning · core', duration: '41 min', volume: 'Intervals', status: 'rest', color: '#f5b35e' },
  { id: 'push-hypertrophy', day: 'THU', title: 'Push hypertrophy', focus: 'Chest · triceps · delts', duration: '55 min', volume: '5.9k kg', status: 'next', color: '#baff45' },
  { id: 'pull-hypertrophy', day: 'FRI', title: 'Pull hypertrophy', focus: 'Back · biceps · rear delts', duration: '57 min', volume: '6.2k kg', status: 'upcoming', color: '#93a8ff' },
  { id: 'active-recovery', day: 'SAT', title: 'Active recovery', focus: 'Mobility · zone 2', duration: '32 min', volume: 'Low intensity', status: 'upcoming', color: '#7fe7d6' },
  { id: 'off-day', day: 'SUN', title: 'Reset day', focus: 'Sleep · walk · prep', duration: 'Optional', volume: 'Recovery', status: 'upcoming', color: '#68717b' },
];

export const exercises: Exercise[] = [
  { id: 'barbell-bench', name: 'Barbell bench press', category: 'Strength', muscle: 'Chest', level: 'Intermediate', equipment: 'Barbell', duration: '8 min', cue: 'Stack your wrists over elbows. Drive through the floor.', description: 'A foundational horizontal press for building pressing strength and upper-body mass. Keep shoulder blades set and lower the bar with control.', sets: '4 × 6–8', imageTone: 'lime' },
  { id: 'front-squat', name: 'Front squat', category: 'Strength', muscle: 'Quads', level: 'Intermediate', equipment: 'Barbell', duration: '10 min', cue: 'Elbows high. Brace before you descend.', description: 'A quad-dominant squat variation that rewards an upright torso and deliberate bracing through every rep.', sets: '4 × 5–7', imageTone: 'cyan' },
  { id: 'cable-row', name: 'Seated cable row', category: 'Hypertrophy', muscle: 'Back', level: 'Beginner', equipment: 'Cable', duration: '7 min', cue: 'Pull with your elbows, not your hands.', description: 'Build back thickness with a stable torso, full reach, and a strong squeeze at the end range.', sets: '3 × 10–12', imageTone: 'violet' },
  { id: 'rdl', name: 'Romanian deadlift', category: 'Strength', muscle: 'Hamstrings', level: 'Intermediate', equipment: 'Dumbbell', duration: '9 min', cue: 'Hips back until hamstrings tell you to stop.', description: 'A controlled hinge that loads the posterior chain through a long range. Keep the weights close to your legs.', sets: '3 × 8–10', imageTone: 'orange' },
  { id: 'ohp', name: 'Standing overhead press', category: 'Strength', muscle: 'Shoulders', level: 'Intermediate', equipment: 'Barbell', duration: '8 min', cue: 'Ribs down. Press in a straight line.', description: 'A strict vertical press that trains shoulder strength and trunk control without relying on momentum.', sets: '3 × 6–8', imageTone: 'lime' },
  { id: 'pull-up', name: 'Neutral-grip pull-up', category: 'Strength', muscle: 'Back', level: 'Intermediate', equipment: 'Bodyweight', duration: '7 min', cue: 'Start from a long hang. Finish chest to bar.', description: 'A joint-friendly vertical pull with a neutral grip. Own the first inch off the bottom.', sets: '4 × 5–8', imageTone: 'cyan' },
  { id: 'bulgarian-split', name: 'Bulgarian split squat', category: 'Hypertrophy', muscle: 'Glutes', level: 'Intermediate', equipment: 'Dumbbell', duration: '9 min', cue: 'Drop straight down. Keep the front foot heavy.', description: 'A unilateral lower-body builder for glutes and quads with an emphasis on balance and control.', sets: '3 × 8 / side', imageTone: 'orange' },
  { id: 'face-pull', name: 'Rope face pull', category: 'Prehab', muscle: 'Rear delts', level: 'Beginner', equipment: 'Cable', duration: '5 min', cue: 'Rotate thumbs behind you at the finish.', description: 'A shoulder-friendly accessory that builds rear-delt strength and reinforces good scapular mechanics.', sets: '3 × 15', imageTone: 'violet' },
];

export const meals = [
  { time: '07:30', type: 'Breakfast', name: 'Cinnamon protein oats', detail: 'Oats · whey · banana · almond butter', kcal: 612, protein: 41 },
  { time: '12:45', type: 'Lunch', name: 'Harissa chicken bowl', detail: 'Chicken thigh · couscous · greens · tahini', kcal: 784, protein: 54 },
  { time: '16:30', type: 'Snack', name: 'Skyr + berries', detail: 'Skyr · blueberries · cacao nibs', kcal: 248, protein: 24 },
  { time: '20:15', type: 'Dinner', name: 'Miso salmon noodles', detail: 'Salmon · soba · edamame · miso broth', kcal: 698, protein: 48 },
];

export const muscles = [
  { id: 'chest', name: 'Chest', group: 'Upper body', volume: '12 sets', trend: '+8%', color: '#baff45', exercises: ['Barbell bench press', 'Incline dumbbell press', 'Cable fly'] },
  { id: 'back', name: 'Back', group: 'Upper body', volume: '15 sets', trend: '+12%', color: '#7fe7d6', exercises: ['Neutral-grip pull-up', 'Seated cable row', 'Lat pulldown'] },
  { id: 'shoulders', name: 'Shoulders', group: 'Upper body', volume: '10 sets', trend: '+5%', color: '#93a8ff', exercises: ['Standing overhead press', 'Lateral raise', 'Rope face pull'] },
  { id: 'quads', name: 'Quads', group: 'Lower body', volume: '14 sets', trend: '+18%', color: '#f5b35e', exercises: ['Front squat', 'Bulgarian split squat', 'Leg press'] },
  { id: 'glutes', name: 'Glutes', group: 'Lower body', volume: '12 sets', trend: '+14%', color: '#e99dce', exercises: ['Romanian deadlift', 'Hip thrust', 'Bulgarian split squat'] },
  { id: 'core', name: 'Core', group: 'Trunk', volume: '8 sets', trend: '+9%', color: '#c6d0d4', exercises: ['Hollow body hold', 'Pallof press', 'Dead bug'] },
];

export const progressData = [58, 63, 61, 69, 72, 76, 74, 81, 84, 82, 89, 92];
export const achievements = [
  { title: 'First 10K volume', date: '2 weeks ago', icon: 'barbell' },
  { title: '12 day rhythm', date: 'Today', icon: 'flame' },
  { title: 'Bench +10 kg', date: '3 weeks ago', icon: 'arrow' },
];