import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { FsFormCabeceraPage } from './fs-form-cabecera.page';

describe('FsFormCabeceraPage', () => {
  let component: FsFormCabeceraPage;
  let fixture: ComponentFixture<FsFormCabeceraPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FsFormCabeceraPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(FsFormCabeceraPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
