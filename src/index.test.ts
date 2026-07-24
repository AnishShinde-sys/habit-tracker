import { HabitTracker } from './index';

describe('HabitTracker', () => {
  let tracker: HabitTracker;

  beforeEach(() => {
    tracker = new HabitTracker();
  });

  test('should add a habit', () => {
    const habit = tracker.addHabit('Exercise', 'daily');
    expect(habit.name).toBe('Exercise');
    expect(habit.frequency).toBe('daily');
    expect(habit.id).toBeDefined();
  });

  test('should retrieve a habit by id', () => {
    const habit = tracker.addHabit('Read', 'daily');
    const retrieved = tracker.getHabit(habit.id);
    expect(retrieved).toEqual(habit);
  });

  test('should return undefined for non-existent habit', () => {
    const retrieved = tracker.getHabit('non-existent');
    expect(retrieved).toBeUndefined();
  });

  test('should complete a habit', () => {
    const habit = tracker.addHabit('Meditate', 'daily');
    const result = tracker.completeHabit(habit.id);
    expect(result).toBeDefined();
    expect(result?.completedDates.length).toBe(1);
  });

  test('should return undefined when completing non-existent habit', () => {
    const result = tracker.completeHabit('non-existent');
    expect(result).toBeUndefined();
  });

  test('should get all habits', () => {
    tracker.addHabit('Exercise', 'daily');
    tracker.addHabit('Read', 'daily');
    const habits = tracker.getAllHabits();
    expect(habits.length).toBe(2);
  });
});
