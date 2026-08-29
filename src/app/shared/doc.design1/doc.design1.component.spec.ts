import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DocDesign1Component } from './doc.design1.component';

describe('DocDesign1Component', () => {
  let component: DocDesign1Component;
  let fixture: ComponentFixture<DocDesign1Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DocDesign1Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DocDesign1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
