import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FuncionalidadeListComponent } from './funcionalidade-list.component';

describe('FuncionalidadeListComponent', () => {
  let component: FuncionalidadeListComponent;
  let fixture: ComponentFixture<FuncionalidadeListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FuncionalidadeListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FuncionalidadeListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
