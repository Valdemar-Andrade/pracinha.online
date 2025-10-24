import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CriarVitrineComponent } from './criar-vitrine.component';

describe('CriarVitrineComponent', () => {
  let component: CriarVitrineComponent;
  let fixture: ComponentFixture<CriarVitrineComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CriarVitrineComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CriarVitrineComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
