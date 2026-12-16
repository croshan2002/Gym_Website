// Edit this file to change the gym's details everywhere on the site.
export const site = {
  name: "IRON FORGE",
  tagline: "Forge your strongest self",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  email: "hello@ironforge.fit",
  address: "12, Anna Salai, Chennai, Tamil Nadu 600002",
  hours: [
    ["Mon – Sat", "5:00 AM – 11:00 PM"],
    ["Sunday", "6:00 AM – 12:00 PM"],
  ],
  instagram: "#",
  stats: [
    ["1,200+", "Active members"],
    ["15", "Certified coaches"],
    ["8,000", "sq.ft floor"],
    ["24", "Weekly classes"],
  ],
};

export const programs = [
  {
    title: "Strength & Powerlifting",
    img: "/images/strength.png",
    text: "Olympic platforms, calibrated plates and coaches who fix your form rep by rep.",
    tags: ["Squat", "Bench", "Deadlift"],
  },
  {
    title: "Boxing & MMA",
    img: "/images/boxing.png",
    text: "Heavy bags, pad work and conditioning rounds that build speed, power and grit.",
    tags: ["Pads", "Sparring", "Cardio"],
  },
  {
    title: "HIIT & Functional",
    img: "/images/hiit.png",
    text: "45-minute high-intensity circuits with kettlebells, sleds and ropes. Burn and build.",
    tags: ["Fat loss", "Mobility", "Endurance"],
  },
];

// Team photo: public/images/team.png. `x` = horizontal centre of each person in the photo (%), left to right.
export const trainers = [
  { name: "Rohan Das", role: "Functional & Mobility", exp: "5 yrs", cert: "ACE-CPT", x: 11.6 },
  { name: "Vikram Selvan", role: "Boxing & MMA", exp: "12 yrs", cert: "State boxing champion", x: 28.8 },
  { name: "Arjun Kumar", role: "Head Strength Coach", exp: "10 yrs", cert: "NSCA-CSCS", x: 49.2 },
  { name: "Karan Mehta", role: "Bodybuilding & Nutrition", exp: "8 yrs", cert: "ISSA · Precision Nutrition", x: 69.6 },
  { name: "Sai Prasad", role: "HIIT & Fat Loss", exp: "6 yrs", cert: "ACSM-CPT", x: 86.6 },
];

export const plans = [
  {
    name: "Monthly",
    price: "1,500",
    per: "/month",
    features: ["Full gym floor access", "Locker & shower", "1 fitness assessment", "Group classes (4/month)"],
    featured: false,
  },
  {
    name: "Quarterly",
    price: "4,000",
    per: "/3 months",
    features: ["Everything in Monthly", "Unlimited group classes", "Custom diet plan", "2 personal training sessions"],
    featured: true,
  },
  {
    name: "Yearly",
    price: "12,000",
    per: "/year",
    features: ["Everything in Quarterly", "Monthly body composition scan", "Guest passes (4)", "Free gym merch kit"],
    featured: false,
  },
];

export const testimonials = [
  { name: "Karthik S.", text: "Lost 14 kg in 5 months. The coaches actually care and the vibe at night with the red lights is unreal.", tag: "−14 kg" },
  { name: "Divya M.", text: "Best boxing classes in the city. I came for fitness and stayed for the community.", tag: "Boxing" },
  { name: "Rahul P.", text: "Deadlift went from 80 to 180 kg. Proper equipment, proper programming.", tag: "+100 kg DL" },
];
