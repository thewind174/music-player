import { ComponentFixture, TestBed } from "@angular/core/testing";
import { ListMusic } from "./list-music";

describe("ListMusic", () => {
  let component: ListMusic;
  let fixture: ComponentFixture<ListMusic>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListMusic],
    }).compileComponents();

    fixture = TestBed.createComponent(ListMusic);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
