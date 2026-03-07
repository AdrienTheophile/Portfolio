import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListProjets } from './list-projets';

describe('ListProjets', () => {
  let component: ListProjets;
  let fixture: ComponentFixture<ListProjets>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListProjets]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListProjets);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
