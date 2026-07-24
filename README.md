# Habit Tracker

[![npm version](https://badge.fury.io/js/habit-tracker.svg)](https://badge.fury.io/js/habit-tracker)
[![Build Status](https://github.com/AnishShinde-sys/habit-tracker/workflows/CI/badge.svg)](https://github.com/AnishShinde-sys/habit-tracker/actions)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A lightweight, type-safe habit tracking application built with TypeScript. Track daily and weekly habits with ease and maintain consistency in your personal development journey.

## Features

- **Add habits**: Create new habits with daily or weekly frequency
- **Track completion**: Mark habits as complete for specific dates
- **Retrieve habits**: Get individual habits by ID or retrieve all habits
- **Type-safe**: Full TypeScript support with comprehensive type definitions
- **Simple API**: Easy-to-use HabitTracker class with intuitive methods
- **Well-tested**: Comprehensive test suite with Jest covering all edge cases
- **Immutable operations**: Habit completion creates new objects (no mutation bugs)
- **Zero dependencies**: Lightweight with no runtime dependencies

## Installation

```bash
npm install habit-tracker
```

### Requirements

- Node.js 14.0 or higher
- TypeScript 4.0 or higher (for TypeScript projects)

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

// Complete a habit for today
tracker.completeHabit(exercise.id);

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

### Real-World Example

```typescript
import HabitTracker from 'habit-tracker';

class PersonalHabitTracker {
  private tracker: HabitTracker;

  constructor() {
    this.tracker = new HabitTracker();
  }

  setupDailyHabits() {
    this.tracker.addHabit('Morning meditation', 'daily');
    this.tracker.addHabit('Exercise for 30 minutes', 'daily');
    this.tracker.addHabit('Read for 20 minutes', 'daily');
  }

  setupWeeklyHabits() {
    this.tracker.addHabit('Weekly meal planning', 'weekly');
    this.tracker.addHabit('Review personal goals', 'weekly');
  }

  completeToday(habitName: string) {
    const habits = this.tracker.getAllHabits();
    const habit = habits.find(h => h.name === habitName);
    if (habit) {
      this.tracker.completeHabit(habit.id);
      console.log(`✓ Completed: ${habitName}`);
    }
  }

  getCompletionRate(): number {
    const habits = this.tracker.getAllHabits();
    const completedToday = habits.filter(h =>
      h.completedDates.some(d =>
        d.toDateString() === new Date().toDateString()
      )
    ).length;
    return (completedToday / habits.length) * 100;
  }
}

// Usage
const myTracker = new PersonalHabitTracker();
myTracker.setupDailyHabits();
myTracker.completeToday('Morning meditation');
console.log(`Today's completion: ${myTracker.getCompletionRate()}%`);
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

- `completeHabit(id: string, date?: Date): Habit | undefined`
  - Marks a habit as complete for the specified date (defaults to today)
  - Returns the updated habit object, or `undefined` if habit not found
  - **Note**: This operation is immutable - it creates and returns a new habit object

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

# Run type checking
npm run typecheck

# Build the project (runs lint, typecheck, and tests)
npm run build
```

### Project Structure

```
habit-tracker/
├── src/
│   ├── index.ts          # Main HabitTracker class
│   └── index.test.ts     # Comprehensive test suite
├── .github/
│   └── workflows/
│       └── ci.yml        # GitHub Actions CI/CD pipeline
├── CHANGELOG.md          # Version history
└── README.md             # This file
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
- Immutability of habit objects

### Test Coverage

The test suite ensures:
- ✅ All public methods are tested
- ✅ Edge cases are handled (non-existent IDs, invalid dates)
- ✅ Immutability is preserved (no mutation bugs)
- ✅ Type safety is maintained

## CI/CD

This project uses GitHub Actions for continuous integration. The CI workflow runs on every push and pull request, executing:

- **Lint checks** with ESLint and TypeScript ESLint
- **Test suite** with Jest and ts-jest
- **TypeScript type checking** with compiler
- **Multi-OS testing** across Ubuntu, macOS, and Windows
- **Multi-version testing** across Node.js 14, 16, 18, 20, and 22

See `.github/workflows/ci.yml` for the full workflow configuration.

### Badge Status

[![Build Status](https://github.com/AnishShinde-sys/habit-tracker/workflows/CI/badge.svg)](https://github.com/AnishShinde-sys/habit-tracker/actions)

## License

MIT © [Ben](https://github.com/AnishShinde-sys)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Development Guidelines

1. Ensure all tests pass: `npm test`
2. Run linting: `npm run lint`
3. Type check: `npm run typecheck`
4. Update tests for new features
5. Update this README for API changes

## Roadmap

Future enhancements planned:

- [ ] Persistence layer (localStorage, file system, database)
- [ ] Habit streaks and statistics
- [ ] Reminder notifications
- [ ] Habit categories and tags
- [ ] Data export/import functionality
- [ ] Web dashboard UI

## Support

- 📖 [Documentation](https://github.com/AnishShinde-sys/habit-tracker)
- 🐛 [Issue Tracker](https://github.com/AnishShinde-sys/habit-tracker/issues)
- 💬 [Discussions](https://github.com/AnishShinde-sys/habit-tracker/discussions)

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for a history of changes to this project.