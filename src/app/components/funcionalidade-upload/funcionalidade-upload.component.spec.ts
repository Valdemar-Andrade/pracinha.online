import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FuncionalidadeUploadComponent } from './funcionalidade-upload.component';

describe('FuncionalidadeUploadComponent', () => {
  let component: FuncionalidadeUploadComponent;
  let fixture: ComponentFixture<FuncionalidadeUploadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FuncionalidadeUploadComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FuncionalidadeUploadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
