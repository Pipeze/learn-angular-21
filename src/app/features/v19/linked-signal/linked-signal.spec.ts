import { describe, it, expect, beforeEach } from 'vitest';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { LinkedSignalDemo } from './linked-signal';

describe('LinkedSignalDemo', () => {
  let fixture: ComponentFixture<LinkedSignalDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LinkedSignalDemo],
      providers: [
        provideRouter([]),
        provideAnimationsAsync(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LinkedSignalDemo);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display initial country (France)', () => {
    expect(fixture.componentInstance.selectedCountry()).toBe('France');
  });

  it('should display shipping value with data-testid="shipping-value"', () => {
    const shippingEl = fixture.nativeElement.querySelector('[data-testid="shipping-value"]');
    expect(shippingEl).toBeTruthy();
    expect(shippingEl.textContent).toContain('Colissimo');
  });
});
