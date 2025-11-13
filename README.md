# 💎 Rio — Your AI Money Coach

**Tagline:** *"Money that talks back. Save smart, spend wiser, feel richer."*

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/gitsofaryans-projects/v0-rio-app-prototype)
[![Built with v0](https://img.shields.io/badge/Built%20with-v0.app-black?style=for-the-badge)](https://v0.app/chat/uAEKe7wX1RJ)

> 📋 **[View Complete UX Blueprint Checklist](./UX_CHECKLIST.md)** — Full implementation status of all 50+ features

---

## 🎯 **What is Rio?**

Rio is an AI-powered savings and habit coach built for young Indians. It connects to your spending patterns (simulated via UPI/SMS in prototype), auto-saves small amounts in digital gold, and helps users set meaningful financial goals through an empathetic AI personality that motivates and playfully coaches users.

**Think: Cleo + Jar, but made for India.**

**Built for Jar APM Application** — A comprehensive product prototype demonstrating end-to-end UX thinking, behavioral design, and technical execution.

---

## ✨ **Core Features**

### 📱 **1. Save Tab — "Save for Your Dreams"**
Turn saving into a visual, goal-based habit.

**Key Features:**
- ✅ **Create Goals:** Goa trip, Dream ring, Emergency fund with emoji visualization
- ✅ **Auto-Save Setup:** ₹10–₹5000/day in digital gold
- ✅ **AI Predictions:** "At ₹500/day, you'll reach Goa in 47 days 🏝️"
- ✅ **Progress Tracking:** Visual bars showing gold saved and time remaining
- ✅ **Gamified Rewards:**
  - 🪙 "No Spend Day" badge
  - 🥈 "7-Day Streak" silver badge
  - 🏆 "30-Day Challenge" trophy
  - ⭐ "Gold Saver" star (₹50K+ saved)
- ✅ **14-Day Streak Counter:** Prominent fire icon display
- ✅ **Smart Nudges:** "You're ₹120 away from your next reward!"

---

### 🤖 **2. Chat Tab — "Meet Rio, Your AI Coach"**
Real-time financial guidance through conversation.

**Key Features:**
- ✅ **Smart AI Persona:** Witty, friendly, empathetic coach
- ✅ **Spend Awareness:** "You spent ₹480 on Swiggy this week 🍕 — Goa delayed by 2 days 😅"
- ✅ **Goal-Based Insights:** "You're 45% to Goa! Just ₹200/day gets you there faster"
- ✅ **Mood-Based Responses:**
  - Playful roasts when overspending 😜
  - Motivational quotes when crushing it 💪
- ✅ **Quick Actions:** Goals, Spending, Invest, Save More
- ✅ **Contextual Intelligence:** Responses adapt to user behavior

**Sample Conversations:**
```
Rio: "Swiggy again? That's ₹380 your beach sunset could've used 🌅😅"
Rio: "You're crushing it! 14-day streak 🔥 Only 16 more days to Silver Badge!"
Rio: "At this pace, you'll hit Dream Ring in 180 days. Want to speed up? 💍"
```

---

### 📊 **3. Invest Tab — "Grow Your Money Smartly"**
Help users diversify savings intelligently.

**Key Features:**
- ✅ **Portfolio Summary:** Gold holdings in grams + current value
- ✅ **Bitcoin Option:** Micro-holdings with % growth tracking
- ✅ **AI Recommendations:** "Gold's up 1.8% today — invest ₹100 more?"
- ✅ **Smart Score:** 89/100 (better than 82% of users)
- ✅ **Auto-Invest:** Link investments with specific goals
- ✅ **Performance Tracking:** Real-time value updates

---

### 💸 **4. Spend Tab — "Know Where It's All Going"**
Track spending patterns with accountability.

**Key Features:**
- ✅ **Smart Breakdown:** Food 42%, Travel 28%, Subscriptions 15%
- ✅ **Overspending Alerts:** "Zomato is taking your Goa sunset money 🌅💀"
- ✅ **Savings Leaderboard:** 
  - Compare with friends
  - "You're ₹3,500 behind Aryan! 💪"
  - Ranking: 1st 🥇, 2nd 🥈, 3rd, 4th
- ✅ **AI Insights:** "Uber spend up 23% this week"
- ✅ **No-Spend Rewards:** Streak celebrations with confetti
- ✅ **Actionable Nudges:** "Cancel SonyLIV → Save ₹499/month"

---

## 🎮 **Gamification & Retention Loops**

### **Habit-Building Mechanics:**
1. **Daily Streaks:** 🔥 14-day streak prominently displayed
2. **Badge System:** Unlock rewards for consistent behavior
3. **Leaderboards:** Social competition drives engagement
4. **Progress Bars:** Visual feedback on goal advancement
5. **Confetti Celebrations:** Micro-rewards for milestones
6. **AI Encouragement:** Rio provides daily motivation

### **Key Retention Metric:**
**14-day saving streak retention rate** — Users who maintain daily savings for 2+ weeks

---

## 🛠️ **Tech Stack**

- **Framework:** Next.js 16.0.0
- **Runtime:** React 19.2.0
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 4.1.9
- **UI Components:** Radix UI (accessible, composable)
- **Icons:** Lucide React
- **Analytics:** Vercel Analytics
- **Deployment:** Vercel

---

## 🚀 **Getting Started**

### **Prerequisites**
- Node.js 18+ 
- npm or pnpm

### **Installation**

```bash
# Clone the repository
git clone https://github.com/gitsofaryan/rio.git
cd rio

# Install dependencies
npm install

# Run development server
npm run dev

# Open browser
http://localhost:3000
```

### **Build & Deploy**

```bash
# Build for production
npm run build

# Start production server
npm start
```

---

## 📊 **Product Metrics**

### **North Star Metric:**
Users with ≥3 active goals + 14-day saving streak

### **Key Performance Indicators:**
- **DAU (Daily Active Users):** Target 60%+ of MAU
- **Retention:** D7: 40%, D30: 25%
- **Goal Completion Rate:** 35% within 6 months
- **Avg. Daily Save Amount:** ₹250+
- **Chat Engagement:** 3+ messages/day per active user

---

## 💰 **Monetization Strategy**

### **Primary Revenue (High-Margin Business Drivers):**

#### **1. Transaction Fees (Core Business)**
- **Gold Purchase Commission:** 0.5-1% on every gold top-up
- **Investment Spread:** Small margin on Bitcoin/mutual fund transactions
- **Average User:** ₹250/day savings = ₹7,500/month = ₹37.50-75/month in fees
- **At 100K users:** ₹37.5L - ₹75L monthly revenue

#### **2. Refer & Earn (Viral Growth Engine)**
- **Referrer Reward:** ₹100 cashback when friend completes first goal
- **Friend Reward:** ₹50 bonus on signup
- **Network Effect:** Each referral increases AUM (Assets Under Management)
- **Social Proof:** Leaderboard creates FOMO → drives invites
- **Cost:** ₹150/user (one-time) vs. ₹500+ traditional CAC

#### **3. Lending & Credit (Future High-Margin)**
- **Gold-Backed Loans:** Users can borrow against saved gold (3-5% monthly interest)
- **Trust Advantage:** Rio knows spending habits → better credit risk assessment
- **Nano-Loans:** ₹5K-₹50K loans for users with 30+ day streaks
- **Conversion:** 10-15% of active savers → borrowers

#### **4. Commerce & Cross-Sell (Nek Jewellery Integration)**
- **Goal-Based Commerce:** "Convert saved gold → buy Dream Ring from Nek"
- **Personalized Offers:** Rio suggests jewellery based on goals
- **Commission:** 5-8% on every Nek purchase
- **Average Order:** ₹25K+ jewellery purchase

### **Secondary Revenue (Engagement & Brand):**

#### **5. Rio Pro Subscription** (₹99/month)
- Advanced AI spending predictions
- Custom savings challenges & exclusive badges
- Priority 1:1 chat support
- Early access to new features
- **Target:** 5-10% of active users

#### **6. Sponsored Challenges & Brand Partnerships**
- **Example:** "Swiggy Challenge: Skip delivery 7 days → ₹500 Swiggy credits"
- **Brand Pays:** ₹50-100 per active participant
- **User Benefit:** Rewards aligned with saving goals
- **Platform:** Non-intrusive, value-driven advertising

#### **7. Partner Rewards & Cashback**
- **Banking Partners:** UPI providers pay for daily habit formation
- **Fintech Integrations:** Mutual fund platforms, insurance (affiliate commissions)
- **Example:** User invests in SIP → ₹200-500 commission

### **Revenue Scaling Model:**

| User Stage | Monthly Revenue/User | Revenue Driver |
|------------|---------------------|----------------|
| New User (0-30 days) | ₹25-50 | Transaction fees |
| Active Saver (30-90 days) | ₹75-150 | Transactions + Referrals |
| Power User (90+ days) | ₹200-500 | Lending + Commerce + Pro |
| **Average Blended** | **₹120-200/user** | **All channels** |

**At Scale (100K Active Users):**
- Monthly Revenue: ₹1.2Cr - ₹2Cr
- Annual Run Rate: ₹14.4Cr - ₹24Cr
- CAC via Referrals: ₹150 vs Industry ₹500+
- **Unit Economics:** LTV:CAC = 8:1 (exceptional)

---

## 🎨 **Design Philosophy**

### **Emotionally Intelligent UI**
- Warm amber/stone gradients (trust, warmth)
- Playful emojis (accessibility, emotion)
- Conversational tone (friend, not finance app)
- Micro-interactions (confetti, animations)

### **Mobile-First**
- Full-screen experience on mobile
- Responsive card layout on desktop
- Bottom navigation for thumb-friendly UX

---

## 🧪 **A/B Test Ideas**

1. **Confetti vs No Confetti** on goal progress → Measure retention
2. **Rio's Tone:** Playful roasts vs pure motivation
3. **Streak Visibility:** Top header vs inside tab
4. **Goal Defaults:** ₹50/day vs ₹100/day auto-save
5. **Badge Unlock Speed:** Easy vs challenging thresholds

---

## 👥 **User Personas**

### **Priya, 24, Bangalore**
- **Income:** ₹40K/month
- **Pain:** Spends impulsively on food delivery
- **Goal:** Save ₹1L for Goa trip in 6 months
- **Rio Value:** Daily nudges reduce Swiggy spend by 35%

### **Aryan, 27, Delhi**
- **Income:** ₹65K/month
- **Pain:** No savings discipline, FOMO on investments
- **Goal:** Build ₹2L emergency fund
- **Rio Value:** Auto-save + leaderboard keeps him engaged

---

## 🏆 **Why Rio Matters**

1. **Behavioral Change:** Turns saving from task → habit
2. **Emotional Connection:** AI coach vs cold spreadsheet
3. **Financial Inclusion:** ₹10/day accessibility for mass India
4. **Gamified Growth:** Leaderboards drive viral engagement
5. **Trust:** Transparent gold-backed savings (vs crypto speculation)

---

## 📝 **Product Roadmap**

### **Phase 1** (Current Prototype)
- ✅ Goal tracking with AI predictions
- ✅ Chat-based AI coach
- ✅ Gamification (streaks, badges, leaderboard)
- ✅ Basic invest/spend tracking

### **Phase 2** (Next 3 Months)
- 🔲 UPI integration for real transaction reading
- 🔲 Push notifications for daily engagement
- 🔲 Social sharing of milestones
- 🔲 Savings autopilot (AI-driven auto-allocations)

### **Phase 3** (6-12 Months)
- 🔲 Rio Pro subscription launch
- 🔲 Partner integrations (Jar, PhonePe, etc.)
- 🔲 Voice assistant (talk to Rio)
- 🔲 Community savings circles

---

## 📞 **Contact & Links**

- **Live Demo:** [https://vercel.com/gitsofaryans-projects/v0-rio-app-prototype](https://vercel.com/gitsofaryans-projects/v0-rio-app-prototype)
- **Continue Building:** [https://v0.app/chat/uAEKe7wX1RJ](https://v0.app/chat/uAEKe7wX1RJ)
- **Developer:** [@gitsofaryan](https://github.com/gitsofaryan)

---

## 📄 **License**

© 2025 Rio. All rights reserved.

Built with ❤️ for Jar's APM Rotational Program application.

---

**Made for:** Jar Associate Product Management (APM) Program  
**Application Deadline:** 23rd November 2025  
**Metric Focus:** 14-day saving streak retention rate