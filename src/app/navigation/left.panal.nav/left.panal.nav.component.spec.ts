import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { LeftPanalNavComponent } from './left.panal.nav.component';

describe('Left.Panal.NavComponent', () => {
  let component: LeftPanalNavComponent;
  let fixture: ComponentFixture<LeftPanalNavComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ LeftPanalNavComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LeftPanalNavComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
