import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvoiceDisplay } from './invoice-display';

describe('InvoiceDisplay', () => {
  let component: InvoiceDisplay;
  let fixture: ComponentFixture<InvoiceDisplay>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InvoiceDisplay]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InvoiceDisplay);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
