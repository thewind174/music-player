import { Component, Input } from "@angular/core";


// interface Artists {
//   id: string,
//   name: string,
//   img: string
// }

@Component({
  imports: [],
  selector: "app-artist",
  styleUrl: "./artist.css",
  templateUrl: "./artist.html",
})
export class Artist {
  @Input({}) artists?: any[];

  /*onClikArtist() {
    let index = Math.floor(Math.random() * ARTIST.length);
    this.firstArtist = ARTIST[index]
  }*/
}
