import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { AgenciasPage } from './agencias.page';

describe('AgenciasPage', () => {
  let component: AgenciasPage;
  let fixture: ComponentFixture<AgenciasPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AgenciasPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(AgenciasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
