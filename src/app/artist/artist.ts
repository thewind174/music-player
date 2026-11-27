import { Component, Input } from "@angular/core";
import { getEventListeners } from "events";

interface Artists {
  id: string,
  name: string,
  img: string
}

@Component({
  imports: [],
  selector: "app-artist",
  styleUrl: "./artist.css",
  templateUrl: "./artist.html",
})
export class Artist {
  @Input({}) artist?: Artists | undefined;

  /*onClikArtist() {
    let index = Math.floor(Math.random() * ARTIST.length);
    this.firstArtist = ARTIST[index]
  }*/
}
