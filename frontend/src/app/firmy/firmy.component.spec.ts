import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { FirmyComponent } from './firmy.component';

describe('FirmyComponent', () => {
  let component: FirmyComponent;
  let fixture: ComponentFixture<FirmyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FirmyComponent ],
      imports: [ FormsModule ]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FirmyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
