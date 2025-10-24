import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AprovarLojistasComponent } from './aprovar-lojistas.component';

describe('AprovarLojistasComponent', () => {
  let component: AprovarLojistasComponent;
  let fixture: ComponentFixture<AprovarLojistasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AprovarLojistasComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AprovarLojistasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
