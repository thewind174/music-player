import { Component } from "@angular/core";

import { ARTIST } from './data';
import { getEventListeners } from "events";

@Component({
  imports: [],
  selector: "app-artist",
  styleUrl: "./artist.css",
  templateUrl: "./artist.html",
})
export class Artist {
  firstArtist = ARTIST[0]
  onClikArtist() {
    let index = Math.floor(Math.random() * ARTIST.length);
    this.firstArtist = ARTIST[index]
  }
}
