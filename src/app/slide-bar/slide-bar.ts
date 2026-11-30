import { Component, ViewChild, ElementRef } from "@angular/core";

@Component({
  imports: [],
  selector: "app-slide-bar",
  styleUrl: "./slide-bar.css",
  templateUrl: "./slide-bar.html",
})

export class SlideBar {
  @ViewChild('sidebar') nav?: ElementRef;
  @ViewChild('toggle_button') button?: ElementRef;

  modifyClasses() {
    this.button?.nativeElement.classList.toggle('rotate');
    this.nav?.nativeElement.classList.toggle('close');
  }

}
