import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PainelLojistaComponent } from './painel-lojista.component';

describe('PainelLojistaComponent', () => {
  let component: PainelLojistaComponent;
  let fixture: ComponentFixture<PainelLojistaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PainelLojistaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PainelLojistaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
