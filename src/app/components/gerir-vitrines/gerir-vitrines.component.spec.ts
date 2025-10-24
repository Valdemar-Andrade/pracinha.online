import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GerirVitrinesComponent } from './gerir-vitrines.component';

describe('GerirVitrinesComponent', () => {
  let component: GerirVitrinesComponent;
  let fixture: ComponentFixture<GerirVitrinesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GerirVitrinesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GerirVitrinesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
