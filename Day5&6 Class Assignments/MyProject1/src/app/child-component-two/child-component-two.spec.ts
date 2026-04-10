import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChildComponentTwo } from './child-component-two';

describe('ChildComponentTwo', () => {
  let component: ChildComponentTwo;
  let fixture: ComponentFixture<ChildComponentTwo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChildComponentTwo],
    }).compileComponents();

    fixture = TestBed.createComponent(ChildComponentTwo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
