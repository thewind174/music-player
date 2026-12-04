import { Component, ViewChild, ElementRef, Output, EventEmitter } from "@angular/core";

@Component({
  imports: [],
  selector: "app-slide-bar",
  styleUrl: "./slide-bar.css",
  templateUrl: "./slide-bar.html",
})

export class SlideBar {
  @ViewChild('sidebar') nav?: ElementRef;
  @ViewChild('toggle_button') button?: ElementRef;
  @Output() pageOutput = new EventEmitter();
  selectedPage = 0


  modifyClasses() {
    this.button?.nativeElement.classList.toggle('rotate');
    this.nav?.nativeElement.classList.toggle('close');
  }

  changePage(actualPage: number) {
    this.selectedPage = actualPage;
    this.pageOutput.emit(this.selectedPage);
  }
}
