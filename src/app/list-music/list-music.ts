import { Component, ViewChild, ElementRef } from "@angular/core";

@Component({
  imports: [],
  selector: "app-list-music",
  styleUrl: "./list-music.css",
  templateUrl: "./list-music.html",
})
export class ListMusic {
  @ViewChild('pause_button') pause_button?: ElementRef;
  @ViewChild('play_button') play_button?: ElementRef;


  changeIcon() {
    console.log('Entra al metodo')
    this.pause_button?.nativeElement.classList.toggle('hidden');
    this.play_button?.nativeElement.classList.toggle('hidden');
  }

}
