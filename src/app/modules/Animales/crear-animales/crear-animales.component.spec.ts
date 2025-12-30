import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrearAnimalesComponent } from './crear-animales.component';

describe('CrearAnimalesComponent', () => {
  let component: CrearAnimalesComponent;
  let fixture: ComponentFixture<CrearAnimalesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CrearAnimalesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CrearAnimalesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
