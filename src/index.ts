export interface Habit {
  id: string;
  name: string;
  frequency: 'daily' | 'weekly';
  completedDates: Date[];
}

export class HabitTracker {
  private habits: Map<string, Habit> = new Map();

  addHabit(name: string, frequency: 'daily' | 'weekly'): Habit {
    const habit: Habit = {
      id: Math.random().toString(36).substring(7),
      name,
      frequency,
      completedDates: [],
    };
    this.habits.set(habit.id, habit);
    return habit;
  }

  getHabit(id: string): Habit | undefined {
    return this.habits.get(id);
  }

  completeHabit(id: string, date: Date = new Date()): Habit | undefined {
    const habit = this.habits.get(id);
    if (!habit) return undefined;
    
    // Create a new habit object to avoid mutation (fixes sync bug)
    const updatedHabit: Habit = {
      ...habit,
      completedDates: [...habit.completedDates, date]
    };
    
    this.habits.set(id, updatedHabit);
    return updatedHabit;
  }

  getAllHabits(): Habit[] {
    return Array.from(this.habits.values());
  }
}

export default HabitTracker;
