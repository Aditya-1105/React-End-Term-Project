import { useMemo } from 'react';

export function useInsights({ spends, budget, workouts, todaysMeals }) {
  return useMemo(() => {
    const insights = [];
    const today = new Date();
    const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
    const dayOfMonth = today.getDate();
    const daysLeft = daysInMonth - dayOfMonth;

    const totalSpent = spends.reduce((sum, s) => sum + Number(s.amount), 0);

    // --- SPEND INSIGHTS ---
    if (budget > 0) {
      const dailyIdeal = Math.round(budget / daysInMonth);
      const expectedByNow = dailyIdeal * dayOfMonth;
      const diff = totalSpent - expectedByNow;
      const remaining = budget - totalSpent;
      const dailyRemaining = Math.round(remaining / Math.max(daysLeft, 1));

      if (totalSpent > budget) {
        // Over budget
        insights.push(`You're ₹${totalSpent - budget} over budget this month. Try sticking to mess for the remaining ${daysLeft} days.`);
      } else if (diff > 0) {
        // Overspending vs daily pace
        insights.push(
          `You're ₹${diff} ahead of your ideal daily limit (₹${dailyIdeal}/day). ` +
          `To finish on track, keep it under ₹${dailyRemaining}/day — mess or canteen tomorrow helps.`
        );
      } else if (daysLeft <= 7 && remaining > 0) {
        // End of month, money left over
        const increasedDaily = Math.round(remaining / Math.max(daysLeft, 1));
        insights.push(
          `${daysLeft} days left and ₹${remaining} remaining. ` +
          `You can comfortably spend ₹${increasedDaily}/day — or save it for next month.`
        );
      } else if (diff <= 0 && totalSpent > 0) {
        // On track
        insights.push(`Expenses are looking fine — you're ₹${Math.abs(diff)} under pace. Keep this up.`);
      }

      // Eating out frequency
      const weekAgo = new Date();
      weekAgo.setDate(today.getDate() - 7);
      const eatingOutCount = spends.filter(s => {
        const d = new Date(s.createdAt || s.date);
        return d >= weekAgo && s.label?.toLowerCase().includes('eating out');
      }).length;

      if (eatingOutCount > 4) {
        insights.push(
          `You've eaten out ${eatingOutCount} times this week. ` +
          `One canteen swap saves ~₹80 and keeps you at ₹${dailyIdeal}/day.`
        );
      }
    } else {
      // No budget set
      insights.push(`No budget set yet — head to Spend and set a monthly limit to track your pace.`);
    }

    // --- WORKOUT INSIGHTS ---
    const sortedWorkouts = [...workouts].sort((a, b) => new Date(b.date) - new Date(a.date));
    const lastWorkout = sortedWorkouts[0];

    if (lastWorkout) {
      const daysSince = Math.floor((today - new Date(lastWorkout.date)) / (1000 * 60 * 60 * 24));
      if (daysSince >= 3) {
        insights.push(`No workout logged in ${daysSince} days. Even a 20-minute session today keeps the habit alive.`);
      }
    }

    let streak = 0;
    for (let i = 0; i < 30; i++) {
      const d = new Date();
      d.setDate(today.getDate() - i);
      const dStr = d.toISOString().split('T')[0];
      if (workouts.some(w => w.date === dStr)) {
        streak++;
      } else {
        if (i === 0) continue;
        break;
      }
    }
    if (streak >= 5) {
      insights.push(`${streak}-day workout streak. Don't break it today.`);
    }

    // --- MEAL INSIGHTS ---
    const mealCount = todaysMeals ? Object.keys(todaysMeals).length : 0;
    if (mealCount < 3) {
      insights.push(`Today's meals aren't fully planned — unplanned days tend to cost more.`);
    }

    return insights.slice(0, 3);
  }, [spends, budget, workouts, todaysMeals]);
}