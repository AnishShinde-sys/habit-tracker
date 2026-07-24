# Habit Tracker

A simple habit tracking application built with TypeScript. Track daily and weekly habits with ease.

## Features

- **Add habits**: Create new habits with daily or weekly frequency
- **Track completion**: Mark habits as complete for specific dates
- **Retrieve habits**: Get individual habits by ID or retrieve all habits
- **Type-safe**: Full TypeScript support with comprehensive type definitions
- **Simple API**: Easy-to-use HabitTracker class
- **Well-tested**: Comprehensive test suite with Jest

## Installation

```bash
npm install habit-tracker
```

## Usage

### Basic Usage

```typescript
import HabitTracker from 'habit-tracker';

const tracker = new HabitTracker();

// Add a daily habit
const exercise = tracker.addHabit('Exercise', 'daily');
console.log(exercise);
// { id: 'abc123', name: 'Exercise', frequency: 'daily', completedDates: [] }

// Add a weekly habit
const reading = tracker.addHabit('Reading', 'weekly');

// Complete a habit
tracker.completeHabit(exercise.id); // Completes for today's date

// Complete for a specific date
const date = new Date('2025-07-24');
tracker.completeHabit(reading.id, date);

// Get a habit by ID
const habit = tracker.getHabit(exercise.id);
console.log(habit.completedDates.length); // 1

// Get all habits
const allHabits = tracker.getAllHabits();
console.log(allHabits.length); // 2
```

### API Reference

#### `HabitTracker`

The main class for managing habits.

**Methods:**

- `addHabit(name: string, frequency: 'daily' | 'weekly'): Habit`
  - Creates a new habit with the given name and frequency
  - Returns the newly created habit object

- `getHabit(id: string): Habit | undefined`
  - Retrieves a habit by its ID
  - Returns `undefined` if habit not found

- `completeHabit(id: string, date?: Date): boolean`
  - Marks a habit as complete for the specified date (defaults to today)
  - Returns `true` if successful, `false` if habit not found

- `getAllHabits(): Habit[]`
  - Returns an array of all tracked habits

#### Type Definitions

```typescript
interface Habit {
  id: string;
  name: string;
  frequency: 'daily' | 'weekly';
  completedDates: Date[];
}
```

## Development

```bash
# Install dependencies
npm install

# Run tests
npm test

# Run linter
npm run lint

# Build the project
npm run build
```

## Testing

The project includes a comprehensive test suite using Jest:

```bash
npm test
```

Tests cover:
- Adding habits with different frequencies
- Completing habits for various dates
- Retrieving habits by ID
- Getting all habits
- Edge cases and error handling

## CI/CD

This project uses GitHub Actions for continuous integration. The CI workflow runs on every push and pull request, executing:

- Lint checks with ESLint
- Test suite with Jest
- TypeScript type checking
- Multi-OS and Node.js version testing

See `.github/workflows/ci.yml` for the full workflow configuration.

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
