import { describe, it, expect, beforeEach } from 'vitest';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Component } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { CodeViewer } from './code-viewer';

@Component({
  template: `<app-code-viewer [code]="code" [label]="label" />`,
  imports: [CodeViewer],
})
class TestHost {
  code = 'const x = 1;';
  label = 'JavaScript';
}

@Component({
  template: `<app-code-viewer [code]="code" />`,
  imports: [CodeViewer],
})
class TestHostDefault {
  code = 'const y = 2;';
}

describe('CodeViewer', () => {
  let fixture: ComponentFixture<TestHost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost, TestHostDefault],
      providers: [provideAnimationsAsync()],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
  });

  it('should create', () => {
    const codeViewer = fixture.nativeElement.querySelector('app-code-viewer');
    expect(codeViewer).toBeTruthy();
  });

  it('should display code content', () => {
    const pre = fixture.nativeElement.querySelector('pre');
    expect(pre.textContent).toContain('const x = 1;');
  });

  it('should display label', () => {
    const label = fixture.nativeElement.querySelector('.code-label');
    expect(label.textContent).toContain('JavaScript');
  });

  it('should display default label when none provided', async () => {
    // Arrange - create a separate fixture with no label binding
    const defaultFixture = TestBed.createComponent(TestHostDefault);
    await defaultFixture.whenStable();

    // Assert
    const label = defaultFixture.nativeElement.querySelector('.code-label');
    expect(label.textContent).toContain('TypeScript');
  });

  it('should have copy button with data-testid="copy-code"', () => {
    const copyBtn = fixture.nativeElement.querySelector('[data-testid="copy-code"]');
    expect(copyBtn).toBeTruthy();
  });
});
