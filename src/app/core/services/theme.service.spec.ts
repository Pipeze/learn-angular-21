import { describe, it, expect, beforeEach } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  let service: ThemeService;

  beforeEach(() => {
    localStorage.clear();

    // Ensure matchMedia returns light preference by default
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }),
    });

    TestBed.configureTestingModule({});
    service = TestBed.inject(ThemeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should default to light mode when no stored preference', () => {
    expect(service.isDark()).toBe(false);
  });

  it('toggle() should switch isDark from false to true and back', () => {
    // Arrange
    expect(service.isDark()).toBe(false);

    // Act
    service.toggle();

    // Assert
    expect(service.isDark()).toBe(true);

    // Act
    service.toggle();

    // Assert
    expect(service.isDark()).toBe(false);
  });

  it('should persist preference to localStorage', () => {
    // Arrange
    service.toggle();

    // Act - flush the effect
    TestBed.flushEffects();

    // Assert
    expect(localStorage.getItem('theme')).toBe('dark');

    // Arrange
    service.toggle();

    // Act
    TestBed.flushEffects();

    // Assert
    expect(localStorage.getItem('theme')).toBe('light');
  });
});
