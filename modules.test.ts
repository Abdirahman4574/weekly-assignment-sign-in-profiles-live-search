import { describe, expect, it } from 'vitest';
import { filterEnabledModules, type PlatformModule } from './modules';

const modules: PlatformModule[] = [
  { id: 'learning', name: 'Learning', path: '/learning', featureFlag: 'learning' },
  { id: 'events', name: 'Events', path: '/events', featureFlag: 'events' },
];

describe('filterEnabledModules', () => {
  it('returns only modules with an explicitly enabled feature flag', () => {
    expect(filterEnabledModules(modules, { learning: true, events: false })).toEqual([
      modules[0],
    ]);
  });

  it('hides modules when a flag is missing or false', () => {
    expect(filterEnabledModules(modules, { learning: false })).toEqual([]);
  });

  it('does not mutate the original module list', () => {
    const original = [...modules];
    filterEnabledModules(modules, { learning: true, events: true });
    expect(modules).toEqual(original);
  });
});
