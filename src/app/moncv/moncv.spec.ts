import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Moncv } from './moncv';

describe('Moncv', () => {
  let component: Moncv;
  let fixture: ComponentFixture<Moncv>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Moncv]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Moncv);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
